import { CategoryForm } from "@/components/admin/category-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "New Category — SMT Admin" };

export default function NewCategoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
          Add category
        </h1>
        <p className="mt-1 text-sm text-smoke">
          Create a new product category
        </p>
      </div>
      <CategoryForm />
    </div>
  );
}
