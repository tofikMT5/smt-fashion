import Link from "next/link";
import { db } from "@/db";
import { products } from "@/db/schema";
import { ProductCard, type CardProduct } from "@/components/site/product-card";
import { Reveal } from "@/components/site/reveal";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

const cats = [
  { key: "all", label: "All" },
  { key: "co-ord-sets", label: "Co-ord Sets" },
  { key: "uppers", label: "Uppers" },
  { key: "lowers", label: "Lowers" },
];

const sorts = [
  { key: "featured", label: "Featured" },
  { key: "new", label: "Newest" },
  { key: "price-asc", label: "Price ↑" },
  { key: "price-desc", label: "Price ↓" },
];

export const metadata = { title: "Shop All — SMT FASHION" };

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const category = typeof sp.category === "string" ? sp.category : "all";
  const sort = typeof sp.sort === "string" ? sp.sort : "featured";

  let list = await db.select().from(products).orderBy(products.id);

  if (category !== "all") list = list.filter((p) => p.category === category);

  switch (sort) {
    case "new":
      list = [...list].sort(
        (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
      );
      break;
    case "price-asc":
      list = [...list].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list = [...list].sort((a, b) => b.price - a.price);
      break;
    default:
      list = [...list].sort(
        (a, b) => Number(b.featured) - Number(a.featured) || b.unitsSold - a.unitsSold,
      );
  }

  const link = (c: string, s: string) => `/shop?category=${c}&sort=${s}`;

  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-28 pt-28 sm:px-8 md:pt-36">
      <Reveal>
        <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-bronze md:text-xs">
          SMT FASHION — Shop
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h1 className="mt-3 font-display text-5xl font-medium tracking-tight md:text-7xl">
          {category === "all" ? (
            <>
              Every <span className="italic">piece.</span>
            </>
          ) : (
            <span className="capitalize">{category.replace("-", " ")}</span>
          )}
        </h1>
      </Reveal>
      <Reveal delay={0.14}>
        <p className="mt-3 text-sm text-smoke">
          {list.length} {list.length === 1 ? "product" : "products"} · Free
          shipping · COD available
        </p>
      </Reveal>

      {/* filter row */}
      <div className="sticky top-16 z-30 -mx-4 mt-10 border-y border-ink/10 bg-ivory/90 px-4 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8 md:top-20">
        <div className="no-scrollbar flex items-center justify-between gap-4 overflow-x-auto">
          <div className="flex items-center gap-2">
            {cats.map((c) => (
              <Link
                key={c.key}
                href={link(c.key, sort)}
                className={cn(
                  "whitespace-nowrap rounded-full border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.15em] transition",
                  category === c.key
                    ? "border-ink bg-ink text-ivory"
                    : "border-ink/15 text-ink/60 hover:border-ink hover:text-ink",
                )}
              >
                {c.label}
              </Link>
            ))}
          </div>
          <div className="hidden items-center gap-3 sm:flex">
            <span className="text-[10px] uppercase tracking-[0.25em] text-smoke">
              Sort
            </span>
            {sorts.map((s) => (
              <Link
                key={s.key}
                href={link(category, s.key)}
                className={cn(
                  "whitespace-nowrap text-[11px] font-semibold transition",
                  sort === s.key
                    ? "text-ink underline underline-offset-4"
                    : "text-ink/45 hover:text-ink",
                )}
              >
                {s.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* grid */}
      {list.length === 0 ? (
        <div className="py-32 text-center text-smoke">
          <p className="font-display text-3xl italic">Nothing here yet.</p>
          <Link
            href="/shop"
            className="mt-6 inline-block border border-ink px-8 py-3 text-xs font-bold uppercase tracking-[0.25em] transition hover:bg-ink hover:text-ivory"
          >
            View everything
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-8 lg:grid-cols-4">
          {list.map((p, i) => {
            const card: CardProduct = {
              id: p.id,
              slug: p.slug,
              name: p.name,
              price: p.price,
              compareAtPrice: p.compareAtPrice,
              image: p.image,
              category: p.category,
              badge: p.badge,
              sizes: p.sizes,
              outOfStockSizes: p.outOfStockSizes,
              inStock: p.inStock,
            };
            return (
              <Reveal key={p.id} delay={Math.min(i, 6) * 0.05}>
                <ProductCard product={card} priority={i < 4} />
              </Reveal>
            );
          })}
        </div>
      )}
    </div>
  );
}
