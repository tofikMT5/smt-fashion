"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Pencil, Trash2, Loader2, Package } from "lucide-react";

type CategoryRow = {
  id: number;
  slug: string;
  name: string;
  image: string;
};

export function CategoriesTable({ categories }: { categories: CategoryRow[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState<number | null>(null);

  const remove = async (c: CategoryRow) => {
    if (!confirm(`Delete category "${c.name}" permanently?`)) return;
    setBusy(c.id);
    await fetch(`/api/admin/categories/${c.id}`, { method: "DELETE" });
    setBusy(null);
    router.refresh();
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm">
      <div className="flex items-center gap-3 border-b border-ink/10 bg-parchment/50 px-4 py-3 md:px-6">
        <Package className="h-4 w-4 text-smoke" strokeWidth={1.5} />
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-smoke">
          {categories.length} categories
        </span>
      </div>
      {categories.map((c) => (
        <div key={c.id} className="flex items-center gap-4 border-b border-ink/5 px-4 py-3.5 last:border-0 md:px-6">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-parchment">
            <Image src={c.image} alt={c.name} fill sizes="48px" className="object-cover" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">{c.name}</p>
            <p className="mt-0.5 text-xs text-smoke">/{c.slug}</p>
          </div>

          <div className="flex items-center gap-1.5">
            {busy === c.id && <Loader2 className="h-3.5 w-3.5 animate-spin text-smoke" />}
            <Link
              href={`/admin/categories/${c.id}`}
              className="rounded-lg border border-ink/10 p-2 transition hover:border-ink hover:bg-ink hover:text-ivory"
            >
              <Pencil className="h-3.5 w-3.5" />
            </Link>
            <button
              onClick={() => remove(c)}
              disabled={busy !== null}
              className="rounded-lg border border-ink/10 p-2 text-red-600 transition hover:border-red-600 hover:bg-red-600 hover:text-white"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
