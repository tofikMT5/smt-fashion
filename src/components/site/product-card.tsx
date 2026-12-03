"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Plus, Check } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { cn, formatINR, getProductStockState } from "@/lib/utils";

export type CardProduct = {
  id: number;
  slug: string;
  name: string;
  price: number;
  compareAtPrice: number | null;
  image: string;
  category: string;
  badge: string | null;
  sizes: string[];
  outOfStockSizes?: string[];
  inStock: boolean;
};

export function ProductCard({
  product,
  aspect = "aspect-[3/4]",
  className,
  priority = false,
}: {
  product: CardProduct;
  aspect?: string;
  className?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 180, damping: 22 });
  const sy = useSpring(py, { stiffness: 180, damping: 22 });
  const rotateX = useTransform(sy, [0, 1], [5, -5]);
  const rotateY = useTransform(sx, [0, 1], [-5, 5]);

  const [sizesOpen, setSizesOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const handleMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const reset = () => {
    px.set(0.5);
    py.set(0.5);
    setSizesOpen(false);
  };

  const quickAdd = (size: string) => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      size,
      price: product.price,
    });
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setSizesOpen(false);
    }, 700);
  };

  const discount = product.compareAtPrice
    ? Math.round((1 - product.price / product.compareAtPrice) * 100)
    : 0;

  const stock = getProductStockState(product);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={cn("group relative", className)}
    >
      <div className={cn("relative overflow-hidden bg-parchment", aspect)}>
        <Link
          href={`/product/${product.slug}`}
          aria-label={product.name}
          className="absolute inset-0 z-10"
        />
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 48vw, (max-width: 1200px) 33vw, 25vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
        />

        {product.badge && (
          <span className="absolute left-3 top-3 z-20 bg-ink px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-ivory">
            {product.badge}
          </span>
        )}
        {discount > 0 && (
          <span className="absolute right-3 top-3 z-20 rounded-full bg-ivory px-2.5 py-1 text-[10px] font-bold text-bronze">
            −{discount}%
          </span>
        )}

        {/* quick add or sold out */}
        <div className="absolute inset-x-3 bottom-3 z-20">
          {stock.isClosed ? (
            <div className="flex w-full items-center justify-center border border-ink/10 bg-parchment/95 py-3 text-[10px] font-bold uppercase tracking-[0.25em] text-red-700 backdrop-blur">
              Out of Stock
            </div>
          ) : sizesOpen ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap items-center justify-center gap-1.5 bg-ivory/95 p-2 backdrop-blur"
            >
              {product.sizes.map((s) => {
                const isSoldOut = stock.outSet.has(s);
                return (
                  <button
                    key={s}
                    disabled={isSoldOut}
                    onClick={() => !isSoldOut && quickAdd(s)}
                    title={isSoldOut ? `${s} — Sold out` : `Quick add ${s}`}
                    className={cn(
                      "min-w-9 border px-2 py-2 text-[11px] font-semibold transition",
                      isSoldOut
                        ? "cursor-not-allowed border-dashed border-ink/15 bg-parchment/70 text-mist line-through"
                        : "border-ink/15 hover:border-ink hover:bg-ink hover:text-ivory",
                    )}
                  >
                    {added && !isSoldOut ? <Check className="mx-auto h-3.5 w-3.5" /> : s}
                  </button>
                );
              })}
            </motion.div>
          ) : (
            <button
              onClick={() => setSizesOpen(true)}
              className="flex w-full translate-y-2 items-center justify-center gap-2 bg-ivory/95 py-3 text-[10px] font-bold uppercase tracking-[0.25em] opacity-0 backdrop-blur transition duration-300 hover:bg-ink hover:text-ivory group-hover:translate-y-0 group-hover:opacity-100"
            >
              <Plus className="h-3.5 w-3.5" /> Quick Add
            </button>
          )}
        </div>
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div>
          <Link
            href={`/product/${product.slug}`}
            className="text-sm font-semibold leading-snug transition hover:text-bronze"
          >
            {product.name}
          </Link>
          <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-smoke">
            {product.category.replace("-", " ")}
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold">{formatINR(product.price)}</p>
          {product.compareAtPrice && (
            <p className="text-xs text-mist line-through">
              {formatINR(product.compareAtPrice)}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
