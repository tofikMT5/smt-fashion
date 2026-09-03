"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, Save, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { AdminProductRow } from "./products-table";

const PRESET_IMAGES = [
  "/images/products/ivory-coord-set.jpg",
  "/images/products/black-coord-set.jpg",
  "/images/products/sage-overshirt.jpg",
  "/images/products/white-tee.jpg",
  "/images/products/charcoal-joggers.jpg",
  "/images/products/sand-linen-shirt.jpg",
  "/images/products/rose-hoodie.jpg",
  "/images/products/navy-polo.jpg",
  "/images/products/denim-jacket.jpg",
  "/images/hero-editorial.jpg",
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
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleSize = (s: string) =>
    setSizes((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s],
    );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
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
        sizes: ALL_SIZES.filter((s) => sizes.includes(s)),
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

        <div>
          <Label>Sizes</Label>
          <div className="flex flex-wrap gap-2">
            {ALL_SIZES.map((s) => (
              <button
                type="button"
                key={s}
                onClick={() => toggleSize(s)}
                className={cn(
                  "min-w-12 rounded-lg border px-4 py-2.5 text-sm font-semibold transition",
                  sizes.includes(s)
                    ? "border-ink bg-ink text-ivory"
                    : "border-ink/15 bg-white hover:border-ink",
                )}
              >
                {s}
              </button>
            ))}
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

        <div className="flex flex-wrap gap-6 pt-1">
          <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="h-4 w-4 accent-ink"
            />
            Featured on homepage
          </label>
          <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold">
            <input
              type="checkbox"
              checked={form.inStock}
              onChange={(e) => setForm({ ...form, inStock: e.target.checked })}
              className="h-4 w-4 accent-ink"
            />
            In stock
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
