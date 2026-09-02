"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatINR } from "@/lib/utils";

export type CartItem = {
  productId: number;
  slug: string;
  name: string;
  image: string;
  size: string;
  qty: number;
  price: number;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "qty">, qty?: number) => void;
  removeItem: (productId: number, size: string) => void;
  setQty: (productId: number, size: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

const STORAGE_KEY = "smt_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const addItem = useCallback((item: Omit<CartItem, "qty">, qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex(
        (p) => p.productId === item.productId && p.size === item.size,
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [...prev, { ...item, qty }];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((productId: number, size: string) => {
    setItems((prev) =>
      prev.filter((p) => !(p.productId === productId && p.size === size)),
    );
  }, []);

  const setQty = useCallback(
    (productId: number, size: string, qty: number) => {
      if (qty <= 0) return removeItem(productId, size);
      setItems((prev) =>
        prev.map((p) =>
          p.productId === productId && p.size === size ? { ...p, qty } : p,
        ),
      );
    },
    [removeItem],
  );

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
    return {
      items,
      count,
      subtotal,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem,
      removeItem,
      setQty,
      clear,
    };
  }, [items, isOpen, addItem, removeItem, setQty, clear]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}

function CartDrawer() {
  const { isOpen, closeCart, items, subtotal, setQty, removeItem } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[100] bg-ink/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 260 }}
            className="fixed right-0 top-0 z-[101] flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
                <h2 className="font-display text-xl tracking-wide">
                  Your Bag
                </h2>
              </div>
              <button
                onClick={closeCart}
                aria-label="Close cart"
                className="rounded-full p-2 transition hover:bg-ink/5"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <ShoppingBag
                    className="h-12 w-12 text-mist"
                    strokeWidth={1}
                  />
                  <p className="text-sm text-smoke">
                    Your bag is empty.
                    <br />
                    Add something beautiful.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="mt-2 border border-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition hover:bg-ink hover:text-ivory"
                  >
                    Shop Now
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-ink/10">
                  {items.map((item) => (
                    <li
                      key={`${item.productId}-${item.size}`}
                      className="flex gap-4 py-5"
                    >
                      <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-parchment">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-semibold leading-snug">
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-xs uppercase tracking-wider text-smoke">
                              Size {item.size}
                            </p>
                          </div>
                          <button
                            onClick={() =>
                              removeItem(item.productId, item.size)
                            }
                            aria-label="Remove item"
                            className="p-1 text-smoke transition hover:text-ink"
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center border border-ink/15">
                            <button
                              onClick={() =>
                                setQty(item.productId, item.size, item.qty - 1)
                              }
                              className="px-2.5 py-1.5 transition hover:bg-ink/5"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-8 text-center text-sm">
                              {item.qty}
                            </span>
                            <button
                              onClick={() =>
                                setQty(item.productId, item.size, item.qty + 1)
                              }
                              className="px-2.5 py-1.5 transition hover:bg-ink/5"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="text-sm font-semibold">
                            {formatINR(item.price * item.qty)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-ink/10 px-6 py-5">
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-smoke">Subtotal</span>
                  <span className="font-semibold">{formatINR(subtotal)}</span>
                </div>
                <div className="mb-4 flex items-center justify-between text-sm">
                  <span className="text-smoke">Delivery</span>
                  <span className="font-semibold text-bronze">FREE</span>
                </div>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="block w-full bg-ink py-4 text-center text-xs font-bold uppercase tracking-[0.25em] text-ivory transition hover:bg-coal"
                >
                  Checkout via WhatsApp
                </Link>
                <p className="mt-3 text-center text-[11px] text-smoke">
                  Order details & photos will be sent to us on WhatsApp
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
