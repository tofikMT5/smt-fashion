import Link from "next/link";
import { Plus } from "lucide-react";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { CategoriesTable } from "@/components/admin/categories-table";

export const dynamic = "force-dynamic";
export const metadata = { title: "Categories — SMT Admin" };

export default async function CategoriesPage() {
  const allCategories = await db.select().from(categories).orderBy(categories.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
            Categories
          </h1>
          <p className="mt-1 text-sm text-smoke">
            Manage your store's categories
          </p>
        </div>
        <Link
          href="/admin/categories/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-ivory transition hover:bg-coal"
        >
          <Plus className="h-4 w-4" />
          Add category
        </Link>
      </div>

      {allCategories.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-ink/10 border-dashed bg-white py-24 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-parchment text-smoke">
            <Plus className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-display text-xl font-medium">No categories yet</h3>
          <p className="mt-1 text-sm text-smoke">Get started by creating your first category.</p>
        </div>
      ) : (
        <CategoriesTable categories={allCategories} />
      )}
    </div>
  );
}
