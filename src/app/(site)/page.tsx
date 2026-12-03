import Link from "next/link";
import { db } from "@/db";
import { products, categories } from "@/db/schema";
import { desc } from "drizzle-orm";
import { Hero } from "@/components/site/hero";
import { Marquee } from "@/components/site/marquee";
import { ProductCard, type CardProduct } from "@/components/site/product-card";
import { CollectionsSection } from "@/components/site/collections-section";
import { CraftSection } from "@/components/site/craft-section";
import { CategoryCircles } from "@/components/site/category-circles";
import { Reveal } from "@/components/site/reveal";
import { ArrowUpRight, MousePointerClick, MessageSquareText, PackageCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

const toCard = (p: typeof products.$inferSelect): CardProduct => ({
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
});

const featuredSpans = [
  { span: "md:col-span-7", aspect: "aspect-[4/5]" },
  { span: "md:col-span-5 md:mt-28", aspect: "aspect-[3/4]" },
  { span: "md:col-span-5 md:-mt-10", aspect: "aspect-[3/4]" },
  { span: "md:col-span-6 md:col-start-7 md:mt-20", aspect: "aspect-[4/5]" },
];

export default async function HomePage() {
  const allCategories = await db.select().from(categories).orderBy(categories.id);
  const all = await db.select().from(products).orderBy(products.id);

  const heroCards = all
    .slice(0, 6)
    .map((p) => ({ image: p.image, name: p.name, slug: p.slug }));

  const featured = all.filter((p) => p.featured).slice(0, 4).map(toCard);
  const bestsellers = [...all]
    .sort((a, b) => b.unitsSold - a.unitsSold)
    .slice(0, 4)
    .map(toCard);

  return (
    <>
      <Hero cards={heroCards} />
      <Marquee />
      <CategoryCircles categories={allCategories} />

      {/* ---------- 01 · Featured — broken editorial grid ---------- */}
      <section className="mx-auto max-w-[1600px] px-4 py-24 sm:px-8 md:py-36">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-bronze md:text-xs">
                01 — Featured
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-3 font-display text-4xl font-medium tracking-tight md:text-6xl">
                This week&rsquo;s <span className="italic">edit</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Link
              href="/shop"
              className="group hidden items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-ink/70 transition hover:text-ink sm:flex"
            >
              Shop all
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-12 md:gap-x-8">
          {featured.map((p, i) => {
            const s = featuredSpans[i % featuredSpans.length];
            return (
              <Reveal
                key={p.id}
                delay={0.08 * i}
                className={cn("col-span-1", i === 0 && "col-span-2 md:col-span-7", s.span)}
              >
                <ProductCard product={p} aspect={s.aspect} priority={i < 2} />
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ---------- 02 · Collections — horizontal scroll ---------- */}
      <CollectionsSection
        panels={[
          {
            title: "Co-ord Sets",
            subtitle: "Upper + Lower, one decision",
            image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
            href: "/shop?category=co-ord-sets",
          },
          {
            title: "Uppers",
            subtitle: "Shirts, tees, polos & layers",
            image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ce3?w=800&q=80",
            href: "/shop?category=uppers",
          },
          {
            title: "Lowers",
            subtitle: "Joggers, trousers & denim",
            image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800&q=80",
            href: "/shop?category=lowers",
          },
        ]}
      />

      {/* ---------- 03 · Craft ---------- */}
      <CraftSection />

      <Marquee dark />

      {/* ---------- 04 · Bestsellers ---------- */}
      <section className="mx-auto max-w-[1600px] px-4 py-24 sm:px-8 md:py-36">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-bronze md:text-xs">
                04 — Most Loved
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-3 font-display text-4xl font-medium tracking-tight md:text-6xl">
                Bestsellers, <span className="italic">restocked</span>
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-8 lg:grid-cols-4">
          {bestsellers.map((p, i) => (
            <Reveal key={p.id} delay={0.06 * i}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- 05 · How ordering works ---------- */}
      <section className="border-y border-ink/10 bg-parchment">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-16 sm:px-8 md:grid-cols-3 md:py-24">
          {[
            {
              icon: MousePointerClick,
              step: "Step 01",
              title: "Pick your fit",
              text: "Browse the drop, choose your size and add pieces to your bag.",
            },
            {
              icon: MessageSquareText,
              step: "Step 02",
              title: "Checkout on WhatsApp",
              text: "Your full order — with photos and sizes — lands on our WhatsApp instantly.",
            },
            {
              icon: PackageCheck,
              step: "Step 03",
              title: "We confirm & ship",
              text: "We call to confirm, pack your order and ship it free across India.",
            },
          ].map((s, i) => (
            <Reveal key={s.title} delay={0.1 * i}>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-ivory">
                    <s.icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-smoke">
                    {s.step}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-medium md:text-3xl">
                  {s.title}
                </h3>
                <p className="max-w-sm text-sm leading-relaxed text-smoke">
                  {s.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="relative overflow-hidden py-28 text-center md:py-40">
        <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-display text-[26vw] font-bold italic leading-none text-outline opacity-[0.06]">
          SMT
        </span>
        <Reveal>
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-bronze md:text-xs">
            Limited stock — Summer '26
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mx-auto mt-5 max-w-3xl px-4 font-display text-5xl font-medium leading-[1.02] tracking-tight md:text-7xl">
            Your fit is <span className="italic text-bronze">waiting.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <Link
            href="/shop"
            className="group mt-10 inline-flex items-center gap-3 bg-ink px-10 py-5 text-xs font-bold uppercase tracking-[0.3em] text-ivory transition hover:bg-coal"
          >
            Shop the collection
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
