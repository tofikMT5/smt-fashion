"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ShoppingBag, User } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop All" },
  { href: "/shop?category=co-ord-sets", label: "Co-ord Sets" },
  { href: "/shop?category=uppers", label: "Uppers" },
  { href: "/shop?category=lowers", label: "Lowers" },
];

export function Nav({ userName }: { userName: string | null }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-ink/10 bg-ivory/85 backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto grid h-16 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-8 md:h-20">
          {/* left */}
          <div className="flex items-center gap-6">
            <button
              className="p-1 md:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <nav className="hidden items-center gap-7 md:flex">
              {links.slice(1, 4).map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/70 transition hover:text-ink"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* centre wordmark */}
          <Link href="/" className="group text-center">
            <span className="font-display text-xl font-semibold tracking-[0.18em] sm:text-2xl md:text-[26px]">
              SMT&nbsp;FASHION
            </span>
            <span className="mx-auto block h-px w-0 bg-bronze transition-all duration-500 group-hover:w-full" />
          </Link>

          {/* right */}
          <div className="flex items-center justify-end gap-1 sm:gap-3">
            <Link
              href={userName ? "/account" : "/login"}
              aria-label="Account"
              className="flex items-center gap-2 rounded-full p-2 transition hover:bg-ink/5"
            >
              <User className="h-5 w-5" strokeWidth={1.5} />
              {userName && (
                <span className="hidden max-w-[90px] truncate text-xs font-semibold sm:block">
                  {userName.split(" ")[0]}
                </span>
              )}
            </Link>
            <button
              onClick={openCart}
              aria-label="Open bag"
              className="relative rounded-full p-2 transition hover:bg-ink/5"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-ivory">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[95] bg-ink/50 backdrop-blur-sm md:hidden"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 240 }}
              className="fixed left-0 top-0 z-[96] flex h-full w-[85%] max-w-sm flex-col bg-ink p-8 text-ivory md:hidden"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-lg tracking-[0.2em]">
                  SMT FASHION
                </span>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2"
                >
                  <X className="h-6 w-6" strokeWidth={1.5} />
                </button>
              </div>
              <nav className="mt-14 flex flex-col gap-2">
                {links.map((l, i) => (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.06 }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setMenuOpen(false)}
                      className="border-b border-ivory/10 py-4 font-display text-3xl font-medium tracking-wide"
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto text-xs uppercase tracking-[0.25em] text-ivory/50">
                Premium menswear · India
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
