"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Loader2,
  MessageCircle,
  MapPin,
  Phone,
} from "lucide-react";
import { cn, formatINR, formatDate } from "@/lib/utils";

export type AdminOrderRow = {
  id: number;
  orderNumber: string;
  status: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  items: { name: string; image: string; size: string; qty: number; price: number }[];
  total: number;
  createdAt: string;
};

const STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

const statusStyle: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  confirmed: "bg-blue-100 text-blue-800 border-blue-200",
  shipped: "bg-violet-100 text-violet-800 border-violet-200",
  delivered: "bg-emerald-100 text-emerald-800 border-emerald-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
};

function StatusSelect({ order }: { order: AdminOrderRow }) {
  const [status, setStatus] = useState(order.status);
  const [saving, setSaving] = useState(false);

  const update = async (value: string) => {
    setStatus(value);
    setSaving(true);
    await fetch(`/api/admin/orders/${order.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: value }),
    });
    setSaving(false);
  };

  return (
    <div className="relative inline-flex items-center" onClick={(e) => e.stopPropagation()}>
      {saving && <Loader2 className="absolute -left-4 h-3 w-3 animate-spin text-smoke" />}
      <select
        value={status}
        onChange={(e) => update(e.target.value)}
        className={cn(
          "cursor-pointer appearance-none rounded-full border py-1.5 pl-3 pr-7 text-[10px] font-bold uppercase tracking-[0.12em]",
          statusStyle[status],
        )}
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2 h-3 w-3 opacity-60" />
    </div>
  );
}

export function OrdersTable({ orders }: { orders: AdminOrderRow[] }) {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === "all" ? orders : orders.filter((o) => o.status === filter)),
    [orders, filter],
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: orders.length };
    for (const s of STATUSES) c[s] = orders.filter((o) => o.status === s).length;
    return c;
  }, [orders]);

  return (
    <div>
      {/* filters */}
      <div className="no-scrollbar mb-5 flex gap-2 overflow-x-auto">
        {["all", ...STATUSES].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={cn(
              "whitespace-nowrap rounded-full border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition",
              filter === s
                ? "border-ink bg-ink text-ivory"
                : "border-ink/15 bg-white text-ink/60 hover:border-ink",
            )}
          >
            {s} ({counts[s] ?? 0})
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm">
        {filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-smoke">
            No {filter} orders.
          </p>
        ) : (
          filtered.map((o) => (
            <div key={o.id} className="border-b border-ink/5 last:border-0">
              <button
                onClick={() => setOpen(open === o.id ? null : o.id)}
                className="grid w-full grid-cols-[1fr_auto] items-center gap-3 px-4 py-4 text-left transition hover:bg-parchment/40 sm:grid-cols-[1.2fr_1fr_auto_auto] md:px-6"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">
                    {o.orderNumber}
                    <span className="ml-2 font-medium text-smoke">
                      {o.customerName}
                    </span>
                  </p>
                  <p className="mt-0.5 truncate text-xs text-smoke">
                    {o.items.map((i) => i.name).join(", ")}
                  </p>
                </div>
                <div className="hidden text-xs text-smoke sm:block">
                  <p className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {o.city}, {o.state}
                  </p>
                  <p className="mt-0.5">{formatDate(o.createdAt)}</p>
                </div>
                <span className="justify-self-end text-sm font-bold sm:justify-self-auto">
                  {formatINR(o.total)}
                </span>
                <div className="flex items-center gap-2 justify-self-end">
                  <StatusSelect order={o} />
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-smoke transition-transform",
                      open === o.id && "rotate-180",
                    )}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {open === o.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden bg-parchment/40"
                  >
                    <div className="grid gap-6 px-4 py-5 sm:grid-cols-2 md:px-6 lg:grid-cols-3">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">
                          Items
                        </p>
                        <ul className="mt-2 space-y-2">
                          {o.items.map((i, idx) => (
                            <li key={idx} className="flex items-center gap-2.5">
                              <div className="relative h-10 w-8 overflow-hidden rounded bg-white">
                                <Image
                                  src={i.image}
                                  alt={i.name}
                                  fill
                                  sizes="32px"
                                  className="object-cover"
                                />
                              </div>
                              <div className="text-xs">
                                <p className="font-semibold">{i.name}</p>
                                <p className="text-smoke">
                                  {i.size} × {i.qty} = {formatINR(i.price * i.qty)}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">
                          Delivery address
                        </p>
                        <p className="mt-2 text-sm leading-relaxed">
                          {o.customerName}
                          <br />
                          {o.address}
                          <br />
                          {o.city}, {o.state} — {o.pincode}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">
                          Contact
                        </p>
                        <p className="mt-2 flex items-center gap-1.5 text-sm">
                          <Phone className="h-3.5 w-3.5" /> {o.phone}
                        </p>
                        <a
                          href={`https://wa.me/91${o.phone.replace(/\D/g, "").slice(-10)}?text=${encodeURIComponent(`Hi ${o.customerName.split(" ")[0]}, this is SMT FASHION regarding your order ${o.orderNumber}.`)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#1eb857]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" /> WhatsApp customer
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
