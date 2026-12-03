"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  MessageCircle,
  Minus,
  Plus,
  Star,
  Truck,
  ShieldCheck,
  RefreshCcw,
  ChevronDown,
} from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { cn, formatINR, getProductStockState } from "@/lib/utils";
import { waLink } from "@/lib/whatsapp";

type PanelProduct = {
  id: number;
  slug: string;
  name: string;
  price: number;
  compareAtPrice: number | null;
  image: string;
  sizes: string[];
  outOfStockSizes?: string[];
  details: string[];
  category: string;
  inStock: boolean;
};

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-ink/10">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-4 text-left text-xs font-bold uppercase tracking-[0.2em]"
      >
        {title}
        <ChevronDown
          className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
          strokeWidth={1.5}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-5 text-sm leading-relaxed text-smoke">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ProductPurchasePanel({ product }: { product: PanelProduct }) {
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const reviews = 40 + ((product.id * 37) % 220);
  const stock = getProductStockState(product);

  const needSize = () => {
    if (stock.isClosed) return true;
    if (!size || stock.outSet.has(size)) {
      setError(true);
      return true;
    }
    return false;
  };

  const handleAdd = () => {
    if (needSize()) return;
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.image,
        size: size!,
        price: product.price,
      },
      qty,
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  };

  const handleWhatsApp = () => {
    if (needSize()) return;
    const origin = window.location.origin;
    const total = product.price * qty;
    const msg = [
      "*NEW ORDER — SMT FASHION*",
      "——————————————",
      `1. ${product.name}`,
      `   Size: ${size}  |  Qty: ${qty}  |  ₹${total.toLocaleString("en-IN")}`,
      `   Photo: ${origin}${product.image}`,
      "——————————————",
      `*TOTAL: ₹${total.toLocaleString("en-IN")}* (Free delivery)`,
      "——————————————",
      "I want to order this piece. Please share payment & delivery details.",
    ].join("\n");
    window.open(waLink(msg), "_blank");
  };

  return (
    <div>
      {/* rating */}
      <div className="flex items-center gap-2">
        <div className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={cn(
                "h-4 w-4",
                i < 5 ? "fill-bronze text-bronze" : "text-mist",
              )}
              strokeWidth={1.5}
            />
          ))}
        </div>
        <span className="text-xs font-semibold">4.9</span>
        <span className="text-xs text-smoke">({reviews} reviews)</span>
      </div>

      <h1 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight md:text-5xl">
        {product.name}
      </h1>

      <div className="mt-4 flex items-baseline gap-3">
        <span className="text-2xl font-semibold">{formatINR(product.price)}</span>
        {product.compareAtPrice && (
          <>
            <span className="text-base text-mist line-through">
              {formatINR(product.compareAtPrice)}
            </span>
            <span className="rounded-full bg-bronze/10 px-2.5 py-1 text-xs font-bold text-bronze">
              Save {Math.round((1 - product.price / product.compareAtPrice) * 100)}%
            </span>
          </>
        )}
      </div>
      <p className="mt-1 text-xs text-smoke">Inclusive of all taxes · Free delivery</p>

      {!stock.isClosed ? (
        <>
          {/* sizes */}
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.2em]">
                Select size{" "}
                {error && <span className="ml-2 text-red-600 normal-case tracking-normal">— please pick an available size</span>}
              </p>
              <span className="text-[11px] uppercase tracking-widest text-smoke">
                True to size
              </span>
            </div>
            <div className={cn("mt-3 flex flex-wrap gap-2", error && "animate-pulse")}>
              {product.sizes.map((s) => {
                const isSoldOut = stock.outSet.has(s);
                return (
                  <button
                    key={s}
                    type="button"
                    disabled={isSoldOut}
                    onClick={() => {
                      if (isSoldOut) return;
                      setSize(s);
                      setError(false);
                    }}
                    title={isSoldOut ? `${s} — Sold out` : `Select size ${s}`}
                    className={cn(
                      "relative min-w-14 border px-4 py-3 text-sm font-semibold transition",
                      isSoldOut
                        ? "cursor-not-allowed border-dashed border-ink/20 bg-parchment/60 text-mist"
                        : size === s
                          ? "border-ink bg-ink text-ivory"
                          : "border-ink/15 hover:border-ink",
                    )}
                  >
                    <span className={cn(isSoldOut && "line-through")}>{s}</span>
                    {isSoldOut && (
                      <span className="mt-0.5 block text-[8px] font-bold uppercase tracking-wider text-red-600/80">
                        Sold out
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {stock.outOfStockSizes.length > 0 && (
              <p className="mt-2.5 text-xs text-smoke">
                Currently sold out in{" "}
                <span className="font-semibold text-ink">
                  {stock.outOfStockSizes.join(", ")}
                </span>
              </p>
            )}
          </div>

          {/* qty + actions */}
          <div className="mt-7 flex items-stretch gap-3">
            <div className="flex items-center border border-ink/15">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="px-3 py-2 transition hover:bg-ink/5"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-9 text-center text-sm font-semibold">{qty}</span>
              <button
                onClick={() => setQty(Math.min(9, qty + 1))}
                className="px-3 py-2 transition hover:bg-ink/5"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={handleAdd}
              className="flex flex-1 items-center justify-center gap-2 bg-ink px-6 py-4 text-xs font-bold uppercase tracking-[0.25em] text-ivory transition hover:bg-coal"
            >
              {added ? (
                <>Added ✓</>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.5} /> Add to Bag
                </>
              )}
            </button>
          </div>

          <button
            onClick={handleWhatsApp}
            className="mt-3 flex w-full items-center justify-center gap-2 border border-[#1faa53]/60 bg-[#25D366]/10 px-6 py-4 text-xs font-bold uppercase tracking-[0.25em] text-[#128C4A] transition hover:bg-[#25D366]/20"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
            Order directly on WhatsApp
          </button>
        </>
      ) : (
        <div className="mt-8 mb-6 border border-red-200 bg-parchment px-6 py-8 text-center">
          <span className="inline-block rounded-full bg-red-100 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-red-700">
            Out of stock
          </span>
          <p className="mt-3 font-display text-2xl font-semibold italic text-ink">
            Currently unavailable
          </p>
          <p className="mt-1.5 text-xs uppercase tracking-widest text-smoke">
            Orders are closed — will be restocked soon
          </p>
        </div>
      )}

      {/* trust row */}
      <div className="mt-7 grid grid-cols-3 gap-3 border-y border-ink/10 py-5 text-center">
        {[
          { icon: Truck, label: "Free shipping" },
          { icon: ShieldCheck, label: "Quality checked" },
          { icon: RefreshCcw, label: "Easy exchange" },
        ].map((t) => (
          <div key={t.label} className="flex flex-col items-center gap-2">
            <t.icon className="h-5 w-5 text-bronze" strokeWidth={1.5} />
            <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-smoke">
              {t.label}
            </span>
          </div>
        ))}
      </div>

      {/* accordions */}
      <div className="mt-2">
        {product.details.length > 0 && (
          <Accordion title="Product details">
            <ul className="list-disc space-y-1.5 pl-4">
              {product.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Accordion>
        )}
        <Accordion title="Fabric & care">
          <p>
            Premium pre-shrunk, bio-washed fabric. Machine wash cold with like
            colours, tumble dry low, warm iron if needed. Do not bleach.
          </p>
        </Accordion>
        <Accordion title="Shipping & exchange">
          <p>
            Dispatched within 24 hours. Delivery in 2–6 working days across
            India. 7-day easy size exchange — just message us on WhatsApp.
          </p>
        </Accordion>
      </div>
    </div>
  );
}
