import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { ProductForm } from "@/components/admin/product-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit Product — SMT Admin" };

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const allProducts = await db
    .select()
    .from(products)
    .where(eq(products.id, Number(id)));

  // For Demo: Manually find since DB mock doesn't filter
  const p = allProducts.find((prod: any) => prod.id === Number(id));

  if (!p) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
          Edit product
        </h1>
        <p className="mt-1 text-sm text-smoke">
          {p.name} · {p.unitsSold} sold so far
        </p>
      </div>
      <ProductForm
        initial={{
          id: p.id,
          slug: p.slug,
          name: p.name,
          category: p.category,
          price: p.price,
          compareAtPrice: p.compareAtPrice,
          image: p.image,
          badge: p.badge,
          featured: p.featured,
          inStock: p.inStock,
          unitsSold: p.unitsSold,
          sizes: p.sizes,
          description: p.description,
          details: p.details,
        }}
      />
    </div>
  );
}
