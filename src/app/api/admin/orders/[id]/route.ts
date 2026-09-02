import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { orders, type OrderStatusValue } from "@/db/schema";
import { requireAdmin } from "@/lib/session";

const ALLOWED: OrderStatusValue[] = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
];

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  try {
    const { status } = await req.json();
    if (!ALLOWED.includes(status)) {
      return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    }
    // For Demo: Mutate global order data since db.update mock doesn't parse where clauses
    const globalForDb = globalThis as any;
    if (globalForDb._ORDER_DATA) {
      const target = globalForDb._ORDER_DATA.find((o: any) => o.id === Number(id));
      if (target) target.status = status;
    }

    const [order] = await db
      .update(orders)
      .set({ status })
      .where(eq(orders.id, Number(id)))
      .returning();
    return NextResponse.json({ ok: true, order });
  } catch {
    return NextResponse.json({ error: "Could not update order." }, { status: 500 });
  }
}
