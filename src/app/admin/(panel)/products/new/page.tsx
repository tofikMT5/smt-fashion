import { ProductForm } from "@/components/admin/product-form";

export const metadata = { title: "New Product — SMT Admin" };

export default function NewProductPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
          Add product
        </h1>
        <p className="mt-1 text-sm text-smoke">
          Fill the details — it goes live on the store instantly.
        </p>
      </div>
      <ProductForm />
    </div>
  );
}
