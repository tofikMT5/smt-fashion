"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Loader2,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { formatINR } from "@/lib/utils";
import { buildOrderMessage, waLink } from "@/lib/whatsapp";

type ServerOrder = {
  orderNumber: string;
  items: { name: string; image: string; size: string; qty: number; price: number }[];
  subtotal: number;
  shipping: number;
  total: number;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  accountEmail: string;
};

function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.25em] text-smoke">
        {label}
      </span>
      <input
        {...props}
        className="w-full border border-ink/15 bg-transparent px-4 py-3.5 text-sm transition placeholder:text-mist"
      />
    </label>
  );
}

export function CheckoutForm({
  user,
}: {
  user: { name: string; email: string; phone: string };
}) {
  const { items, subtotal, clear } = useCart();
  const [form, setForm] = useState({
    customerName: user.name,
    phone: user.phone,
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [placed, setPlaced] = useState<ServerOrder | null>(null);
  const [placedWaUrl, setPlacedWaUrl] = useState<string>("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: items.map((i) => ({
            productId: i.productId,
            size: i.size,
            qty: i.qty,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not place the order.");
        return;
      }
      const order: ServerOrder = data.order;
      const message = buildOrderMessage({
        ...order,
        origin: window.location.origin,
      });
      const url = waLink(message);
      setPlaced(order);
      setPlacedWaUrl(url);
      clear();
      window.open(url, "_blank");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (placed) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto mt-14 max-w-xl border border-ink/10 bg-parchment/60 p-8 text-center md:p-12"
      >
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <CheckCircle2 className="h-8 w-8 text-emerald-700" strokeWidth={1.5} />
        </span>
        <h2 className="mt-6 font-display text-3xl font-medium md:text-4xl">
          Order <span className="italic">placed!</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-smoke">
          Order <span className="font-bold text-ink">{placed.orderNumber}</span>{" "}
          of <span className="font-bold text-ink">{formatINR(placed.total)}</span>{" "}
          has been saved. We opened WhatsApp with your complete order — just
          press <span className="font-semibold text-ink">Send</span> and
          we&rsquo;ll confirm within minutes.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={placedWaUrl}
            target="_blank"
            rel="noreferrer"
            className="flex flex-1 items-center justify-center gap-2 bg-[#25D366] px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#1eb857]"
          >
            <MessageCircle className="h-4 w-4" /> Open WhatsApp again
          </a>
          <Link
            href="/account"
            className="flex flex-1 items-center justify-center gap-2 border border-ink px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] transition hover:bg-ink hover:text-ivory"
          >
            Track in my account
          </Link>
        </div>
      </motion.div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mt-14 border border-dashed border-ink/20 p-12 text-center">
        <p className="font-display text-2xl italic">Your bag is empty.</p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 bg-ink px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] text-ivory transition hover:bg-coal"
        >
          <RotateCcw className="h-4 w-4" /> Back to shop
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16"
    >
      {/* delivery details */}
      <div>
        <h2 className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em]">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[10px] text-ivory">
            1
          </span>
          Delivery details
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field
            label="Full name"
            required
            value={form.customerName}
            onChange={set("customerName")}
            placeholder="Rahul Sharma"
          />
          <Field
            label="Phone (WhatsApp)"
            required
            type="tel"
            value={form.phone}
            onChange={set("phone")}
            placeholder="98XXXXXXXX"
          />
          <div className="sm:col-span-2">
            <Field
              label="Full address (house no, street, landmark)"
              required
              value={form.address}
              onChange={set("address")}
              placeholder="B-42, Shastri Nagar, near City Mall"
            />
          </div>
          <Field
            label="City"
            required
            value={form.city}
            onChange={set("city")}
            placeholder="Jaipur"
          />
          <Field
            label="State"
            required
            value={form.state}
            onChange={set("state")}
            placeholder="Rajasthan"
          />
          <Field
            label="Pincode"
            required
            inputMode="numeric"
            pattern="[0-9]{6}"
            maxLength={6}
            value={form.pincode}
            onChange={set("pincode")}
            placeholder="302016"
          />
          <Field label="Account email" value={user.email} readOnly disabled />
        </div>

        {error && (
          <p className="mt-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-8 flex w-full items-center justify-center gap-3 bg-[#25D366] py-5 text-xs font-bold uppercase tracking-[0.25em] text-white transition hover:bg-[#1eb857] disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Placing order…
            </>
          ) : (
            <>
              <MessageCircle className="h-5 w-5" />
              Place order on WhatsApp — {formatINR(subtotal)}
            </>
          )}
        </button>
        <p className="mt-3 flex items-center justify-center gap-2 text-center text-[11px] text-smoke">
          <ShieldCheck className="h-4 w-4" /> Your details stay between you and
          SMT FASHION
        </p>
      </div>

      {/* order summary */}
      <aside className="h-max border border-ink/10 bg-parchment/60 p-6 lg:sticky lg:top-28">
        <h2 className="text-xs font-bold uppercase tracking-[0.3em]">
          Order summary
        </h2>
        <ul className="mt-5 space-y-4">
          {items.map((i) => (
            <li key={`${i.productId}-${i.size}`} className="flex gap-3">
              <div className="relative h-16 w-13 shrink-0 overflow-hidden bg-parchment">
                <Image
                  src={i.image}
                  alt={i.name}
                  fill
                  sizes="52px"
                  className="object-cover"
                />
                <span className="absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-ivory">
                  {i.qty}
                </span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold leading-snug">{i.name}</p>
                <p className="mt-0.5 text-xs uppercase tracking-wider text-smoke">
                  Size {i.size}
                </p>
              </div>
              <p className="text-sm font-semibold">
                {formatINR(i.price * i.qty)}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-6 space-y-2 border-t border-ink/10 pt-4 text-sm">
          <div className="flex justify-between">
            <span className="text-smoke">Subtotal</span>
            <span className="font-semibold">{formatINR(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-smoke">Delivery</span>
            <span className="font-semibold text-bronze">FREE</span>
          </div>
          <div className="flex justify-between pt-2 text-base font-bold">
            <span>Total</span>
            <span>{formatINR(subtotal)}</span>
          </div>
        </div>
      </aside>
    </form>
  );
}
