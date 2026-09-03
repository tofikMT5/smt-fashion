import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { requireAdmin } from "@/lib/session";
import { slugify } from "@/lib/utils";

async function getId(params: Promise<{ id: string }>) {
  const { id } = await params;
  return Number(id);
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = await getId(params);
  try {
    const b = await req.json();

    const updates = {
      name: String(b.name ?? "").trim(),
      slug: b.slug ? slugify(String(b.slug)) : undefined,
      description: String(b.description ?? ""),
      details: Array.isArray(b.details) ? b.details.map(String) : [],
      category: String(b.category ?? "uppers"),
      price: Math.round(Number(b.price)),
      compareAtPrice: b.compareAtPrice ? Math.round(Number(b.compareAtPrice)) : null,
      image: String(b.image ?? ""),
      images: Array.isArray(b.images) ? b.images.map(String) : [],
      sizes: Array.isArray(b.sizes) && b.sizes.length ? b.sizes.map(String) : ["S", "M", "L", "XL"],
      badge: b.badge ? String(b.badge) : null,
      featured: Boolean(b.featured),
      inStock: Boolean(b.inStock),
    };

    const globalForDb = globalThis as any;
    if (globalForDb._PRODUCT_DATA) {
      const target = globalForDb._PRODUCT_DATA.find((p: any) => p.id === id);
      if (target) Object.assign(target, updates);
    }

    const [product] = await db
      .update(products)
      .set(updates)
      .where(eq(products.id, id))
      .returning();

    return NextResponse.json({ ok: true, product });
  } catch {
    return NextResponse.json({ error: "Could not update product." }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = await getId(params);
  try {
    // For Demo: Mutate global product data to ensure deletion persists
    const globalForDb = globalThis as any;
    if (globalForDb._PRODUCT_DATA) {
      const idx = globalForDb._PRODUCT_DATA.findIndex((p: any) => p.id === id);
      if (idx !== -1) {
        globalForDb._PRODUCT_DATA.splice(idx, 1);
      }
    }

    await db.delete(products).where(eq(products.id, id));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Could not delete. Product may be linked to orders." },
      { status: 500 },
    );
  }
}
