import { desc, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import { orders, users } from "@/db/schema";
import { formatINR, formatDate } from "@/lib/utils";
import { Users, MessageCircle } from "lucide-react";

export const dynamic = "force-dynamic";
export const metadata = { title: "Customers — SMT Admin" };

export default async function AdminCustomersPage() {
  const allUsers = await db
    .select()
    .from(users)
    .where(eq(users.role, "customer"))
    .orderBy(desc(users.createdAt));
  const customers = allUsers.filter((u: any) => u.role === "customer");

  const allOrders = await db
    .select()
    .from(orders)
    .where(ne(orders.status, "cancelled"));
  const liveOrders = allOrders.filter((o: any) => o.status !== "cancelled");

  const statsMap = new Map<number, { count: number; spent: number; city: string }>();
  for (const o of liveOrders) {
    if (!o.userId) continue;
    const s = statsMap.get(o.userId) ?? { count: 0, spent: 0, city: "" };
    s.count += 1;
    s.spent += o.total;
    s.city = o.city;
    statsMap.set(o.userId, s);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
          Customers
        </h1>
        <p className="mt-1 text-sm text-smoke">
          {customers.length} registered accounts — every signup lands here.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-ink/10 bg-parchment/50 px-4 py-3 md:px-6">
          <Users className="h-4 w-4 text-smoke" strokeWidth={1.5} />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-smoke">
            Account directory
          </span>
        </div>

        {customers.length === 0 ? (
          <p className="py-16 text-center text-sm text-smoke">
            No customers yet.
          </p>
        ) : (
          customers.map((c) => {
            const s = statsMap.get(c.id);
            return (
              <div
                key={c.id}
                className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-ink/5 px-4 py-4 last:border-0 md:px-6"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-display text-sm font-semibold text-ivory">
                  {c.name.slice(0, 1).toUpperCase()}
                </span>
                <div className="min-w-[140px] flex-1">
                  <p className="text-sm font-bold">{c.name}</p>
                  <p className="text-xs text-smoke">{c.email}</p>
                </div>
                <div className="hidden text-xs text-smoke sm:block">
                  <p>{c.phone || "—"}</p>
                  <p className="mt-0.5">Joined {formatDate(c.createdAt)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">
                    {s ? formatINR(s.spent) : "₹0"}
                  </p>
                  <p className="text-xs text-smoke">
                    {s?.count ?? 0} orders{s?.city ? ` · ${s.city}` : ""}
                  </p>
                </div>
                {c.phone && (
                  <a
                    href={`https://wa.me/91${c.phone.replace(/\D/g, "").slice(-10)}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`WhatsApp ${c.name}`}
                    className="rounded-full border border-[#25D366]/40 p-2 text-[#128C4A] transition hover:bg-[#25D366] hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
