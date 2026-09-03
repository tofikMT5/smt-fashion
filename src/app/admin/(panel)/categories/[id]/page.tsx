import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { CategoryForm } from "@/components/admin/category-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit Category — SMT Admin" };

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [c] = await db
    .select()
    .from(categories)
    .where(eq(categories.id, Number(id)));

  if (!c) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
          Edit category
        </h1>
        <p className="mt-1 text-sm text-smoke">
          {c.name}
        </p>
      </div>
      <CategoryForm
        initial={{
          id: c.id,
          slug: c.slug,
          name: c.name,
          image: c.image,
        }}
      />
    </div>
  );
}
