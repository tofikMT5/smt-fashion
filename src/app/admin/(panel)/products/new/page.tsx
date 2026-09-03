import { db } from "@/db";
import { categories } from "@/db/schema";
import { ProductForm } from "@/components/admin/product-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "New Product — SMT Admin" };

export default async function NewProductPage() {
  const allCategories = await db.select().from(categories).orderBy(categories.name);
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
          Add product
        </h1>
        <p className="mt-1 text-sm text-smoke">
          Create a new product listing
        </p>
      </div>
      <ProductForm categories={allCategories.map(c => ({ slug: c.slug, name: c.name }))} />
    </div>
  );
}
