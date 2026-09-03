"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Pencil, Trash2, Loader2, Star, Package } from "lucide-react";
import { cn, formatINR } from "@/lib/utils";

export type AdminProductRow = {
  id: number;
  slug: string;
  name: string;
  category: string;
  price: number;
  compareAtPrice: number | null;
  image: string;
  images: string[];
  badge: string | null;
  featured: boolean;
  inStock: boolean;
  unitsSold: number;
  sizes: string[];
  description: string;
  details: string[];
};

function Row({ p }: { p: AdminProductRow }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [state, setState] = useState({ featured: p.featured, inStock: p.inStock });
  const [deleted, setDeleted] = useState(false);

  const patch = async (updates: Partial<typeof state>) => {
    const next = { ...state, ...updates };
    setState(next);
    setBusy(true);
    await fetch(`/api/admin/products/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...p, ...next }),
    });
    setBusy(false);
    router.refresh();
  };

  const remove = async () => {
    if (!confirm(`Delete "${p.name}" permanently?`)) return;
    setBusy(true);
    await fetch(`/api/admin/products/${p.id}`, { method: "DELETE" });
    setDeleted(true);
    router.refresh();
  };

  if (deleted) return null;

  return (
    <div className="flex items-center gap-4 border-b border-ink/5 px-4 py-3.5 last:border-0 md:px-6">
      <Link
        href={`/admin/products/${p.id}`}
        className="relative h-14 w-11 shrink-0 overflow-hidden rounded bg-parchment"
      >
        <Image src={p.image} alt={p.name} fill sizes="44px" className="object-cover" />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="truncate text-sm font-bold">{p.name}</p>
          {p.badge && (
            <span className="rounded-full bg-parchment px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider">
              {p.badge}
            </span>
          )}
        </div>
        <p className="mt-0.5 text-xs capitalize text-smoke">
          {p.category.replace("-", " ")} · {p.unitsSold} sold
        </p>
      </div>

      <div className="hidden text-right sm:block">
        <p className="text-sm font-bold">{formatINR(p.price)}</p>
        {p.compareAtPrice && (
          <p className="text-xs text-mist line-through">
            {formatINR(p.compareAtPrice)}
          </p>
        )}
      </div>

      <div className="hidden items-center gap-2 md:flex">
        <button
          onClick={() => patch({ inStock: !state.inStock })}
          className={cn(
            "rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider transition",
            state.inStock
              ? "border-emerald-200 bg-emerald-100 text-emerald-800"
              : "border-red-200 bg-red-100 text-red-700",
          )}
        >
          {state.inStock ? "In stock" : "Out of stock"}
        </button>
        <button
          onClick={() => patch({ featured: !state.featured })}
          aria-label="Toggle featured"
          className={cn(
            "rounded-full border p-2 transition",
            state.featured
              ? "border-amber-300 bg-amber-100 text-amber-600"
              : "border-ink/10 text-mist hover:text-amber-500",
          )}
        >
          <Star className={cn("h-3.5 w-3.5", state.featured && "fill-amber-500")} />
        </button>
      </div>

      <div className="flex items-center gap-1.5">
        {busy && <Loader2 className="h-3.5 w-3.5 animate-spin text-smoke" />}
        <Link
          href={`/admin/products/${p.id}`}
          aria-label={`Edit ${p.name}`}
          className="rounded-lg border border-ink/10 p-2 transition hover:border-ink hover:bg-ink hover:text-ivory"
        >
          <Pencil className="h-3.5 w-3.5" />
        </Link>
        <button
          onClick={remove}
          disabled={busy}
          aria-label={`Delete ${p.name}`}
          className="rounded-lg border border-ink/10 p-2 text-red-600 transition hover:border-red-600 hover:bg-red-600 hover:text-white"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export function ProductsTable({ products }: { products: AdminProductRow[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm">
      <div className="flex items-center gap-3 border-b border-ink/10 bg-parchment/50 px-4 py-3 md:px-6">
        <Package className="h-4 w-4 text-smoke" strokeWidth={1.5} />
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-smoke">
          {products.length} products
        </span>
      </div>
      {products.map((p) => (
        <Row key={p.id} p={p} />
      ))}
    </div>
  );
}
