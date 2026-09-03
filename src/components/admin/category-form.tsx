"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, Save, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const input =
  "w-full rounded-lg border border-ink/15 bg-white px-4 py-3 text-sm transition placeholder:text-mist";

export function CategoryForm({ initial }: { initial?: { id: number; slug: string; name: string; image: string } }) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: initial?.name ?? "",
    slug: initial?.slug ?? "",
    image: initial?.image ?? "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=400&fit=crop",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const res = await fetch(
        initial ? `/api/admin/categories/${initial.id}` : "/api/admin/categories",
        {
          method: initial ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save.");
        return;
      }
      router.push("/admin/categories");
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
          <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">
            Category name
          </span>
          <input
            className={input}
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Jewellery"
          />
        </div>

        <div>
          <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">
            Slug (Optional)
          </span>
          <input
            className={input}
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            placeholder="e.g. jewellery"
          />
        </div>
      </div>

      <div className="space-y-5 rounded-2xl border border-ink/10 bg-white p-5 shadow-sm md:p-7">
        <div>
          <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">
            Category Image (Circular Icon)
          </span>
          <div className="relative mx-auto mt-4 aspect-square w-32 overflow-hidden rounded-full bg-parchment shadow-sm">
            {form.image && (
              <Image
                src={form.image}
                alt="Preview"
                fill
                sizes="128px"
                className="object-cover"
              />
            )}
          </div>
          <input
            className={cn(input, "mt-6")}
            value={form.image}
            required
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            placeholder="Image URL..."
          />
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
                {initial ? "Save changes" : "Create category"}
              </>
            )}
          </button>
          <Link
            href="/admin/categories"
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
