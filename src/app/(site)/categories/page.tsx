import Image from "next/image";
import Link from "next/link";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { Reveal } from "@/components/site/reveal";
import { ArrowUpRight } from "lucide-react";

export const dynamic = "force-dynamic";
export const metadata = { title: "Categories — SMT FASHION" };

export default async function CategoriesPage() {
  const allCategories = await db.select().from(categories).orderBy(categories.id);

  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-28 pt-28 sm:px-8 md:pt-36">
      <Reveal>
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-smoke">
          SMT FASHION — EXPLORE
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <h1 className="mt-3 font-display text-5xl font-medium tracking-tight md:text-7xl">
          All Collections
        </h1>
        <p className="mt-4 max-w-lg text-sm text-smoke md:text-base leading-relaxed">
          Discover our full range of carefully curated styles and premium drops. Find exactly what you're looking for by browsing our dedicated collections.
        </p>
      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {allCategories.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.05}>
            <Link
              href={`/shop?category=${c.slug}`}
              className="group relative flex aspect-[3/4] w-full overflow-hidden rounded-2xl bg-parchment"
            >
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                className="object-cover transition-transform duration-[800ms] group-hover:scale-105"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
              
              <div className="absolute bottom-0 left-0 flex w-full items-end justify-between p-4 sm:p-6 md:p-8">
                <div className="min-w-0 pr-2">
                  <h2 className="font-display text-lg sm:text-2xl font-medium tracking-tight text-white md:text-3xl truncate">
                    {c.name}
                  </h2>
                  <div className="mt-1 sm:mt-2 flex items-center gap-2 overflow-hidden">
                    <p className="text-[8px] sm:text-[10px] font-bold uppercase tracking-wider text-white/70 transition-transform duration-500 group-hover:translate-x-0 group-hover:text-white truncate">
                      Explore Collection
                    </p>
                  </div>
                </div>
                
                <div className="hidden sm:flex h-10 w-10 shrink-0 translate-x-4 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-x-0 group-hover:bg-white group-hover:text-ink group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
