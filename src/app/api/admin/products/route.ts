import { NextResponse } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";
import { requireAdmin } from "@/lib/session";
import { slugify } from "@/lib/utils";

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const b = await req.json();
    const name = String(b.name ?? "").trim();
    const price = Number(b.price);
    if (!name || !price) {
      return NextResponse.json({ error: "Name and price are required." }, { status: 400 });
    }

    let slug = slugify(b.slug ? String(b.slug) : name);
    if (!slug) slug = `product-${Date.now()}`;
    const existing = await db.select().from(products);
    if (existing.some((p) => p.slug === slug)) slug = `${slug}-${Date.now().toString(36)}`;

    const [product] = await db
      .insert(products)
      .values({
        name,
        slug,
        description: String(b.description ?? ""),
        details: Array.isArray(b.details) ? b.details.map(String) : [],
        category: String(b.category ?? "uppers"),
        price: Math.round(price),
        compareAtPrice: b.compareAtPrice ? Math.round(Number(b.compareAtPrice)) : null,
        image: String(b.image ?? "/images/products/white-tee.jpg"),
        images: Array.isArray(b.images) ? b.images.map(String) : [],
        sizes: Array.isArray(b.sizes) && b.sizes.length ? b.sizes.map(String) : ["S", "M", "L", "XL"],
        badge: b.badge ? String(b.badge) : null,
        featured: Boolean(b.featured),
        inStock: b.inStock === undefined ? true : Boolean(b.inStock),
      })
      .returning();

    return NextResponse.json({ ok: true, product });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Could not create product." }, { status: 500 });
  }
}
