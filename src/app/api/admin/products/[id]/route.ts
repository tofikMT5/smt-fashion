import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { requireAdmin } from "@/lib/session";
import { normalizeSizeInventory, slugify } from "@/lib/utils";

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
    const { sizes, outOfStockSizes } = normalizeSizeInventory(b.sizes, b.outOfStockSizes);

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
      sizes,
      outOfStockSizes,
      badge: b.badge ? String(b.badge) : null,
      featured: Boolean(b.featured),
      inStock: Boolean(b.inStock),
    };

    const [product] = await db
      .update(products)
      .set(updates)
      .where(eq(products.id, id))
      .returning();

    if (!product) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    revalidatePath("/");
    revalidatePath("/shop");
    revalidatePath(`/product/${product.slug}`);
    revalidatePath("/admin/products");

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
    await db.delete(products).where(eq(products.id, id));
    revalidatePath("/");
    revalidatePath("/shop");
    revalidatePath("/admin/products");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Could not delete. Product may be linked to orders." },
      { status: 500 },
    );
  }
}
