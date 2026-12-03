"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, Save, ArrowLeft, Eye, EyeOff, Ban, CheckCircle2, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { AdminProductRow } from "./products-table";

const PRESET_IMAGES = [
  "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
  "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800&q=80",
  "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
  "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&q=80",
];

const ALL_SIZES = ["S", "M", "L", "XL", "XXL"];

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">
      {children}
    </span>
  );
}

const input =
  "w-full rounded-lg border border-ink/15 bg-white px-4 py-3 text-sm transition placeholder:text-mist";

export function ProductForm({
  initial,
  categories,
}: {
  initial?: AdminProductRow;
  categories: { slug: string; name: string }[];
}) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: initial?.name ?? "",
    slug: initial?.slug ?? "",
    category: initial?.category ?? "uppers",
    price: initial?.price?.toString() ?? "",
    compareAtPrice: initial?.compareAtPrice?.toString() ?? "",
    image: initial?.image ?? PRESET_IMAGES[0],
    badge: initial?.badge ?? "",
    description: initial?.description ?? "",
    details: (initial?.details ?? []).join("\n"),
    featured: initial?.featured ?? false,
    inStock: initial?.inStock ?? true,
  });
  const [images, setImages] = useState<string[]>(initial?.images ?? []);
  const [sizes, setSizes] = useState<string[]>(initial?.sizes ?? ["S", "M", "L", "XL"]);
  const [outOfStockSizes, setOutOfStockSizes] = useState<string[]>(
    initial?.outOfStockSizes ?? [],
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const orderedSizes = Array.from(new Set([...ALL_SIZES, ...sizes]));

  const toggleSizeVisible = (s: string) => {
    if (sizes.includes(s)) {
      if (sizes.length === 1) {
        setError("Keep at least one size visible (mark it Sold Out if unavailable).");
        return;
      }
      setError(null);
      setSizes((prev) => prev.filter((x) => x !== s));
      setOutOfStockSizes((prev) => prev.filter((x) => x !== s));
    } else {
      setError(null);
      setSizes((prev) => orderedSizes.filter((x) => x === s || prev.includes(x)));
    }
  };

  const toggleSizeStock = (s: string) => {
    if (!sizes.includes(s)) return;
    setOutOfStockSizes((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s],
    );
  };

  const setAllSizesStock = (inStockAll: boolean) => {
    setOutOfStockSizes(inStockAll ? [] : [...sizes]);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sizes.length === 0) {
      setError("Please select at least one size.");
      return;
    }
    setError(null);
    setSaving(true);
    try {
      const visibleOrdered = orderedSizes.filter((s) => sizes.includes(s));
      const body = {
        name: form.name,
        slug: form.slug,
        category: form.category,
        price: Number(form.price),
        compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : null,
        image: form.image,
        badge: form.badge || null,
        description: form.description,
        details: form.details
          .split("\n")
          .map((d) => d.trim())
          .filter(Boolean),
        images: images.filter(Boolean),
        sizes: visibleOrdered,
        outOfStockSizes: visibleOrdered.filter((s) => outOfStockSizes.includes(s)),
        featured: form.featured,
        inStock: form.inStock,
      };
      const res = await fetch(
        initial ? `/api/admin/products/${initial.id}` : "/api/admin/products",
        {
          method: initial ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        },
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save.");
        return;
      }
      router.push("/admin/products");
      router.refresh();
    } catch {
      setError("Network error.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
      <div className="space-y-5 rounded-2xl border border-ink/10 bg-white p-5 shadow-sm md:p-7">
        <div>
          <Label>Product name</Label>
          <input
            className={input}
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Ivory Linen Co-ord Set"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label>Price (₹)</Label>
            <input
              className={input}
              required
              type="number"
              min="1"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="2499"
            />
          </div>
          <div>
            <Label>Compare-at price (₹, optional)</Label>
            <input
              className={input}
              type="number"
              min="0"
              value={form.compareAtPrice}
              onChange={(e) => setForm({ ...form, compareAtPrice: e.target.value })}
              placeholder="3499"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label>Category</Label>
            <select
              className={input}
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Label>Badge (optional)</Label>
            <input
              className={input}
              value={form.badge}
              onChange={(e) => setForm({ ...form, badge: e.target.value })}
              placeholder="New / Bestseller / Limited"
            />
          </div>
        </div>

        <div className="rounded-xl border border-ink/10 bg-parchment/35 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <Label>Sizes &amp; Stock (Amazon / Flipkart style)</Label>
              <p className="text-xs text-smoke">
                Hide sizes you don&rsquo;t carry, or mark individual sizes Sold Out while keeping them visible.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAllSizesStock(true)}
                className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-800 transition hover:bg-emerald-100"
              >
                All In Stock
              </button>
              <button
                type="button"
                onClick={() => setAllSizesStock(false)}
                className="rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-red-700 transition hover:bg-red-100"
              >
                Mark All Sold Out
              </button>
            </div>
          </div>

          <div className="divide-y divide-ink/10 rounded-lg border border-ink/10 bg-white">
            {orderedSizes.map((s) => {
              const visible = sizes.includes(s);
              const soldOut = visible && outOfStockSizes.includes(s);
              return (
                <div
                  key={s}
                  className={cn(
                    "flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 transition",
                    !visible && "bg-parchment/40 opacity-70",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex h-9 w-11 items-center justify-center rounded-md border text-sm font-bold",
                        !visible
                          ? "border-ink/10 bg-parchment text-smoke line-through"
                          : soldOut
                            ? "border-red-200 bg-red-50 text-red-600 line-through"
                            : "border-ink bg-ink text-ivory",
                      )}
                    >
                      {s}
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-ink">
                        {!visible
                          ? "Hidden from store"
                          : soldOut
                            ? "Visible — Sold Out"
                            : "Visible — In Stock"}
                      </p>
                      <p className="text-[11px] text-smoke">
                        {!visible
                          ? "Customers won’t see this size"
                          : soldOut
                            ? "Shown crossed out; cannot be ordered"
                            : "Available to add to bag & order"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {visible && (
                      <button
                        type="button"
                        onClick={() => toggleSizeStock(s)}
                        className={cn(
                          "flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition",
                          soldOut
                            ? "border-red-300 bg-red-100 text-red-700 hover:bg-red-200/70"
                            : "border-emerald-300 bg-emerald-100 text-emerald-800 hover:bg-emerald-200/70",
                        )}
                      >
                        {soldOut ? (
                          <>
                            <Ban className="h-3.5 w-3.5" /> Sold Out
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" /> In Stock
                          </>
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleSizeVisible(s)}
                      className={cn(
                        "flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition",
                        visible
                          ? "border-ink/15 bg-white text-ink hover:border-ink"
                          : "border-ink bg-ink text-ivory",
                      )}
                      title={visible ? "Hide size from storefront" : "Show size on storefront"}
                    >
                      {visible ? (
                        <>
                          <Eye className="h-3.5 w-3.5" /> Visible
                        </>
                      ) : (
                        <>
                          <EyeOff className="h-3.5 w-3.5" /> Hidden
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <Label>Description</Label>
          <textarea
            className={cn(input, "min-h-24 resize-y")}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="A short, honest line about the piece…"
          />
        </div>

        <div>
          <Label>Details (one per line)</Label>
          <textarea
            className={cn(input, "min-h-32 resize-y")}
            value={form.details}
            onChange={(e) => setForm({ ...form, details: e.target.value })}
            placeholder={"100% washed linen — 180 GSM\nRelaxed camp collar\nCorozo buttons\nPre-shrunk & bio-washed"}
          />
        </div>

        <div className="space-y-4 pt-1">
          <div>
            <Label>Product Order Status (Master Switch)</Label>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setForm({ ...form, inStock: true })}
                className={cn(
                  "flex items-start gap-3 rounded-xl border p-3.5 text-left transition",
                  form.inStock
                    ? "border-emerald-500 bg-emerald-50/70 ring-1 ring-emerald-500"
                    : "border-ink/15 bg-white hover:border-ink/30",
                )}
              >
                <CheckCircle2
                  className={cn(
                    "mt-0.5 h-5 w-5 shrink-0",
                    form.inStock ? "text-emerald-700" : "text-mist",
                  )}
                />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink">
                    In Stock — Open
                  </p>
                  <p className="mt-0.5 text-[11px] text-smoke">
                    Accepting orders for available sizes
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setForm({ ...form, inStock: false })}
                className={cn(
                  "flex items-start gap-3 rounded-xl border p-3.5 text-left transition",
                  !form.inStock
                    ? "border-red-500 bg-red-50/80 ring-1 ring-red-500"
                    : "border-ink/15 bg-white hover:border-ink/30",
                )}
              >
                <ShieldAlert
                  className={cn(
                    "mt-0.5 h-5 w-5 shrink-0",
                    !form.inStock ? "text-red-600" : "text-mist",
                  )}
                />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink">
                    Out of Stock — Close Orders
                  </p>
                  <p className="mt-0.5 text-[11px] text-smoke">
                    Shows Out of Stock; nobody can order
                  </p>
                </div>
              </button>
            </div>
            {form.inStock && sizes.every((s) => outOfStockSizes.includes(s)) && (
              <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
                All visible sizes are currently marked Sold Out — this product will automatically appear as Out of Stock on the store until at least one size is back in stock.
              </p>
            )}
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="h-4 w-4 accent-ink"
            />
            Featured on homepage
          </label>
        </div>
      </div>

      {/* image picker */}
      <div className="space-y-5 rounded-2xl border border-ink/10 bg-white p-5 shadow-sm md:p-7">
        <div>
          <Label>Product image</Label>
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-parchment">
            <Image
              src={form.image || PRESET_IMAGES[0]}
              alt="Preview"
              fill
              sizes="(max-width: 1024px) 100vw, 30vw"
              className="object-cover"
            />
          </div>
          <input
            className={cn(input, "mt-3")}
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            placeholder="/images/products/…"
          />
        </div>
        <div>
          <Label>Or pick from studio shots</Label>
          <div className="grid grid-cols-5 gap-2">
            {PRESET_IMAGES.map((src) => (
              <button
                type="button"
                key={src}
                onClick={() => setForm({ ...form, image: src })}
                className={cn(
                  "relative aspect-[3/4] overflow-hidden rounded-md ring-2 transition",
                  form.image === src ? "ring-ink" : "ring-transparent hover:ring-ink/30",
                )}
              >
                <Image src={src} alt="" fill sizes="60px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        <hr className="my-6 border-ink/10" />
        
        <div>
          <div className="flex items-center justify-between mb-3">
            <Label>Additional Images</Label>
            <button
              type="button"
              onClick={() => setImages([...images, ""])}
              className="text-[10px] font-bold uppercase tracking-wider text-ink hover:underline"
            >
              + Add Image
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {images.map((img, i) => (
              <div key={i} className="relative rounded-lg border border-ink/10 p-3 bg-parchment/30">
                <button
                  type="button"
                  onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                  className="absolute right-2 top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm hover:text-red-500"
                >
                  &times;
                </button>
                <div className="relative mb-3 aspect-[3/4] w-full overflow-hidden rounded-md bg-parchment">
                  {img && (
                    <Image
                      src={img}
                      alt="Preview"
                      fill
                      sizes="(max-width: 1024px) 100vw, 15vw"
                      className="object-cover"
                    />
                  )}
                </div>
                <input
                  className={cn(input, "py-2 text-xs")}
                  value={img}
                  onChange={(e) => {
                    const next = [...images];
                    next[i] = e.target.value;
                    setImages(next);
                  }}
                  placeholder="/images/products/..."
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink py-4 text-xs font-bold uppercase tracking-[0.25em] text-ivory transition hover:bg-coal disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <Save className="h-4 w-4" />
                {initial ? "Save changes" : "Create product"}
              </>
            )}
          </button>
          <Link
            href="/admin/products"
            className="flex items-center justify-center gap-2 rounded-xl border border-ink/15 py-4 text-xs font-bold uppercase tracking-[0.25em] transition hover:border-ink"
          >
            <ArrowLeft className="h-4 w-4" /> Cancel
          </Link>
        </div>
        {error && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
