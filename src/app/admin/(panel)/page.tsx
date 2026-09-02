import Link from "next/link";
import Image from "next/image";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { orders, products, users } from "@/db/schema";
import { formatINR, timeAgo } from "@/lib/utils";
import {
  IndianRupee,
  ShoppingCart,
  Clock,
  Users,
  ArrowUpRight,
  Package,
} from "lucide-react";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard — SMT Admin" };

const statusDot: Record<string, string> = {
  pending: "bg-amber-500",
  confirmed: "bg-blue-500",
  shipped: "bg-violet-500",
  delivered: "bg-emerald-500",
  cancelled: "bg-red-500",
};

export default async function AdminDashboard() {
  const allOrders = await db.select().from(orders).orderBy(desc(orders.createdAt));
  const allProducts = await db.select().from(products);
  const customers = await db.select().from(users).where(eq(users.role, "customer"));

  const live = allOrders.filter((o) => o.status !== "cancelled");
  const revenue = live.reduce((s, o) => s + o.total, 0);
  const pending = allOrders.filter((o) => o.status === "pending");
  const pendingValue = pending.reduce((s, o) => s + o.total, 0);
  const today = allOrders.filter(
    (o) => new Date(o.createdAt).toDateString() === new Date().toDateString(),
  );

  // last 14 days revenue series
  const days: { label: string; date: string; value: number }[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toDateString();
    const value = live
      .filter((o) => new Date(o.createdAt).toDateString() === key)
      .reduce((s, o) => s + o.total, 0);
    days.push({
      label: d.toLocaleDateString("en-IN", { weekday: "short" }),
      date: d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
      value,
    });
  }
  const maxDay = Math.max(...days.map((d) => d.value), 1);

  // orders by city
  const cityMap = new Map<string, { count: number; value: number }>();
  for (const o of live) {
    const c = cityMap.get(o.city) ?? { count: 0, value: 0 };
    c.count += 1;
    c.value += o.total;
    cityMap.set(o.city, c);
  }
  const cities = [...cityMap.entries()]
    .map(([city, v]) => ({ city, ...v }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
  const maxCity = Math.max(...cities.map((c) => c.count), 1);

  const topProducts = [...allProducts]
    .sort((a, b) => b.unitsSold - a.unitsSold)
    .slice(0, 4);

  const stats = [
    {
      icon: IndianRupee,
      label: "Total revenue",
      value: formatINR(revenue),
      sub: `${live.length} paid orders`,
    },
    {
      icon: ShoppingCart,
      label: "Total orders",
      value: String(allOrders.length),
      sub: `+${today.length} today`,
    },
    {
      icon: Clock,
      label: "Pending orders",
      value: String(pending.length),
      sub: `${formatINR(pendingValue)} to collect`,
    },
    {
      icon: Users,
      label: "Customers",
      value: String(customers.length),
      sub: "registered accounts",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
          Overview
        </h1>
        <p className="mt-1 text-sm text-smoke">
          Your store at a glance — updated live.
        </p>
      </div>

      {/* stat cards */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-5">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm md:p-6"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">
                {s.label}
              </span>
              <s.icon className="h-4 w-4 text-bronze" strokeWidth={1.5} />
            </div>
            <p className="mt-3 font-display text-2xl font-semibold md:text-3xl">
              {s.value}
            </p>
            <p className="mt-1 text-xs text-smoke">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        {/* revenue chart */}
        <div className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm md:p-7">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.15em]">
                Revenue — last 14 days
              </h2>
              <p className="mt-0.5 text-xs text-smoke">
                Excluding cancelled orders
              </p>
            </div>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
              Live
            </span>
          </div>
          <div className="mt-8 flex h-44 items-end gap-1.5 md:gap-2.5">
            {days.map((d) => (
              <div
                key={d.date}
                className="group flex flex-1 flex-col items-center gap-2"
                title={`${d.date}: ${formatINR(d.value)}`}
              >
                <span className="text-[10px] font-semibold text-ink/0 transition group-hover:text-ink">
                  {d.value > 0 ? `₹${(d.value / 1000).toFixed(1)}k` : ""}
                </span>
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-bronze-deep to-bronze transition group-hover:from-ink group-hover:to-coal"
                  style={{ height: `${Math.max((d.value / maxDay) * 100, 3)}%` }}
                />
                <span className="text-[9px] uppercase text-smoke">
                  {d.label.slice(0, 2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* orders by city */}
        <div className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm md:p-7">
          <h2 className="text-sm font-bold uppercase tracking-[0.15em]">
            Orders by city
          </h2>
          <p className="mt-0.5 text-xs text-smoke">Where your orders come from</p>
          <div className="mt-6 space-y-4">
            {cities.length === 0 && (
              <p className="text-sm text-smoke">No orders yet.</p>
            )}
            {cities.map((c) => (
              <div key={c.city}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold">{c.city}</span>
                  <span className="text-xs text-smoke">
                    {c.count} orders · {formatINR(c.value)}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-parchment">
                  <div
                    className="h-1.5 rounded-full bg-ink"
                    style={{ width: `${(c.count / maxCity) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        {/* recent orders */}
        <div className="rounded-2xl border border-ink/10 bg-white shadow-sm">
          <div className="flex items-center justify-between p-5 pb-4 md:p-7 md:pb-4">
            <h2 className="text-sm font-bold uppercase tracking-[0.15em]">
              Recent orders
            </h2>
            <Link
              href="/admin/orders"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-bronze transition hover:text-ink"
            >
              View all <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-ink/5">
            {allOrders.slice(0, 6).map((o) => (
              <div
                key={o.id}
                className="flex items-center gap-4 px-5 py-3.5 md:px-7"
              >
                <span className={`h-2 w-2 rounded-full ${statusDot[o.status]}`} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">
                    {o.orderNumber} — {o.customerName}
                  </p>
                  <p className="text-xs text-smoke">
                    {o.items.length} item{o.items.length > 1 ? "s" : ""} · {o.city} ·{" "}
                    {timeAgo(o.createdAt)}
                  </p>
                </div>
                <span className="text-sm font-bold">{formatINR(o.total)}</span>
              </div>
            ))}
            {allOrders.length === 0 && (
              <p className="px-7 py-10 text-center text-sm text-smoke">
                No orders yet — share your store link!
              </p>
            )}
          </div>
        </div>

        {/* top products */}
        <div className="rounded-2xl border border-ink/10 bg-white shadow-sm">
          <div className="flex items-center justify-between p-5 pb-4 md:p-7 md:pb-4">
            <h2 className="text-sm font-bold uppercase tracking-[0.15em]">
              Top products
            </h2>
            <Link
              href="/admin/products"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-bronze transition hover:text-ink"
            >
              Manage <Package className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-ink/5">
            {topProducts.map((p) => (
              <div key={p.id} className="flex items-center gap-3 px-5 py-3 md:px-7">
                <div className="relative h-11 w-9 overflow-hidden rounded bg-parchment">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{p.name}</p>
                  <p className="text-xs text-smoke">{formatINR(p.price)}</p>
                </div>
                <span className="rounded-full bg-parchment px-2.5 py-1 text-xs font-bold">
                  {p.unitsSold} sold
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
