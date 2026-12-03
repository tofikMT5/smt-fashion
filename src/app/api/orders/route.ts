import { NextResponse } from "next/server";
import { inArray, sql } from "drizzle-orm";
import { db } from "@/db";
import { orders, products, type OrderItem } from "@/db/schema";
import { getSession } from "@/lib/session";
import { generateOrderNumber, getProductStockState } from "@/lib/utils";

type IncomingItem = { productId: number; size: string; qty: number };

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Please log in to place an order." }, { status: 401 });
  }

  try {
    const body = await req.json();
    const incoming: IncomingItem[] = Array.isArray(body.items) ? body.items : [];
    const customerName = String(body.customerName ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const address = String(body.address ?? "").trim();
    const city = String(body.city ?? "").trim();
    const state = String(body.state ?? "").trim();
    const pincode = String(body.pincode ?? "").trim();

    if (incoming.length === 0) {
      return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
    }
    if (!customerName || !phone || !address || !city || !state || !pincode) {
      return NextResponse.json(
        { error: "Please complete all delivery details." },
        { status: 400 },
      );
    }

    const ids = incoming.map((i) => Number(i.productId));
    const dbProducts = await db
      .select()
      .from(products)
      .where(inArray(products.id, ids));

    const items: OrderItem[] = [];
    for (const i of incoming) {
      const p = dbProducts.find((d) => d.id === Number(i.productId));
      if (!p) continue;

      const stock = getProductStockState(p);
      if (stock.isClosed) {
        return NextResponse.json(
          { error: `"${p.name}" is currently out of stock.` },
          { status: 400 },
        );
      }

      const requestedSize = String(i.size ?? "").trim();
      if (!p.sizes.includes(requestedSize) || stock.outSet.has(requestedSize)) {
        return NextResponse.json(
          {
            error: `"${p.name}" (Size ${requestedSize || "selected"}) is currently sold out. Please remove it from your bag or choose another size.`,
          },
          { status: 400 },
        );
      }

      const qty = Math.max(1, Math.min(9, Number(i.qty) || 1));
      items.push({
        productId: p.id,
        name: p.name,
        image: p.image,
        size: requestedSize,
        qty,
        price: p.price,
      });
    }

    if (items.length === 0) {
      return NextResponse.json({ error: "Products not found." }, { status: 400 });
    }

    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = 0;
    const total = subtotal + shipping;

    const [order] = await db
      .insert(orders)
      .values({
        orderNumber: generateOrderNumber(),
        userId: session.uid,
        customerName,
        phone,
        address,
        city,
        state,
        pincode,
        items,
        subtotal,
        shipping,
        total,
        status: "pending",
      })
      .returning();

    // bump units sold
    for (const i of items) {
      await db
        .update(products)
        .set({ unitsSold: sql`${products.unitsSold} + ${i.qty}` })
        .where(sql`${products.id} = ${i.productId}`);
    }

    return NextResponse.json({
      ok: true,
      order: {
        orderNumber: order.orderNumber,
        items,
        subtotal,
        shipping,
        total,
        customerName,
        phone,
        address,
        city,
        state,
        pincode,
        accountEmail: session.email,
      },
    });
  } catch (e) {
    console.error("order error", e);
    return NextResponse.json(
      { error: "Could not place the order. Please try again." },
      { status: 500 },
    );
  }
}
