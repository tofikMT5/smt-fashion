import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { ProductPurchasePanel } from "@/components/site/product-purchase-panel";
import { ProductCard } from "@/components/site/product-card";
import { Reveal } from "@/components/site/reveal";
import { ChevronRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product] = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug));

  if (!product) notFound();

  const related = (
    await db.select().from(products).where(eq(products.category, product.category))
  )
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-28 pt-24 sm:px-8 md:pt-32">
      {/* breadcrumb */}
      <nav className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-smoke">
        <Link href="/" className="transition hover:text-ink">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/shop" className="transition hover:text-ink">
          Shop
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* gallery */}
        <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
          <div className="relative">
            <div className="sticky top-28 space-y-4">
              <div className="relative aspect-[3/4] overflow-hidden bg-parchment">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                {product.badge && (
                  <span className="absolute left-4 top-4 bg-ink px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ivory">
                    {product.badge}
                  </span>
                )}
              </div>
              {/* fabric close-up — editorial second frame */}
              <div className="relative hidden aspect-[16/10] overflow-hidden bg-parchment lg:block">
                <Image
                  src={product.image}
                  alt={`${product.name} fabric detail`}
                  fill
                  sizes="50vw"
                  className="object-cover scale-[2.6] object-[center_35%]"
                />
                <span className="absolute bottom-3 left-3 bg-ivory/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.25em] backdrop-blur">
                  Fabric close-up
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* purchase column */}
        <div className="lg:max-w-xl">
          <ProductPurchasePanel
            product={{
              id: product.id,
              slug: product.slug,
              name: product.name,
              price: product.price,
              compareAtPrice: product.compareAtPrice,
              image: product.image,
              sizes: product.sizes,
              details: product.details,
              category: product.category,
              inStock: product.inStock,
            }}
          />

          {product.description && (
            <p className="mt-6 border-l-2 border-bronze pl-4 text-sm leading-relaxed text-smoke">
              {product.description}
            </p>
          )}
        </div>
      </div>

      {/* related */}
      {related.length > 0 && (
        <section className="mt-28">
          <Reveal>
            <h2 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
              Pairs <span className="italic">well with</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-8 lg:grid-cols-4">
            {related.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.06}>
                <ProductCard
                  product={{
                    id: p.id,
                    slug: p.slug,
                    name: p.name,
                    price: p.price,
                    compareAtPrice: p.compareAtPrice,
                    image: p.image,
                    category: p.category,
                    badge: p.badge,
                    sizes: p.sizes,
                    inStock: p.inStock,
                  }}
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
