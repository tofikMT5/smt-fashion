import Link from "next/link";
import { db } from "@/db";
import { products } from "@/db/schema";
import { ProductsTable } from "@/components/admin/products-table";
import { Plus } from "lucide-react";

export const dynamic = "force-dynamic";
export const metadata = { title: "Products — SMT Admin" };

export default async function AdminProductsPage() {
  const all = await db.select().from(products).orderBy(products.id);

  const serialized = all.map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: p.category,
    price: p.price,
    compareAtPrice: p.compareAtPrice,
    image: p.image,
    images: p.images,
    badge: p.badge,
    featured: p.featured,
    inStock: p.inStock,
    unitsSold: p.unitsSold,
    sizes: p.sizes,
    outOfStockSizes: p.outOfStockSizes,
    description: p.description,
    details: p.details,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
            Products
          </h1>
          <p className="mt-1 text-sm text-smoke">
            Manage pricing, stock and what appears on the store.
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-ivory transition hover:bg-coal"
        >
          <Plus className="h-4 w-4" /> Add product
        </Link>
      </div>
      <ProductsTable products={serialized} />
    </div>
  );
}
