import Image from "next/image";
import { redirect } from "next/navigation";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { orders, users } from "@/db/schema";
import { getSession } from "@/lib/session";
import { LogoutButton } from "@/components/logout-button";
import { formatINR, formatDate, cn } from "@/lib/utils";
import { Package, User2 } from "lucide-react";

export const dynamic = "force-dynamic";
export const metadata = { title: "My Account — SMT FASHION" };

const statusStyle: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-blue-100 text-blue-800",
  shipped: "bg-violet-100 text-violet-800",
  delivered: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-red-100 text-red-700",
};

export default async function AccountPage() {
  const session = await getSession();
  if (!session) redirect("/login?next=/account");

  // For Demo: Use session data directly since DB is mocked
  const user = {
    name: session.name,
    email: session.email,
    phone: session.phone || "Update in settings",
    createdAt: new Date(), // Mock date
  };
  const allOrders = await db
    .select()
    .from(orders)
    .where(eq(orders.userId, session.uid))
    .orderBy(desc(orders.createdAt));

  // For Demo: Manually filter since mock DB doesn't process where clauses
  const myOrders = allOrders.filter((o: any) => o.userId === session.uid);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-28 pt-28 sm:px-8 md:pt-36">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-bronze">
            My account
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium tracking-tight md:text-5xl">
            Namaste, <span className="italic">{user?.name?.split(" ")[0] ?? "friend"}</span>
          </h1>
        </div>
        <LogoutButton />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="border border-ink/10 bg-parchment/60 p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-ivory">
              <User2 className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <div>
              <p className="text-sm font-bold">{user?.name}</p>
              <p className="text-xs text-smoke">{user?.email}</p>
            </div>
          </div>
          {user?.phone && (
            <p className="mt-3 text-xs text-smoke">Phone: {user.phone}</p>
          )}
          <p className="mt-1 text-xs text-smoke">
            Member since {formatDate(user.createdAt)}
          </p>
        </div>
        <div className="border border-ink/10 bg-parchment/60 p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-ivory">
              <Package className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <div>
              <p className="text-sm font-bold">{myOrders.length} orders</p>
              <p className="text-xs text-smoke">
                {myOrders.filter((o) => o.status === "pending").length} pending
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-smoke">
            Questions about an order? WhatsApp us at +91 85292 01446.
          </p>
        </div>
      </div>

      <h2 className="mt-14 font-display text-2xl font-medium md:text-3xl">
        Order history
      </h2>

      {myOrders.length === 0 ? (
        <div className="mt-6 border border-dashed border-ink/20 p-10 text-center text-sm text-smoke">
          No orders yet — your first fit is a click away.
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {myOrders.map((o) => (
            <div key={o.id} className="border border-ink/10">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-parchment/60 px-5 py-3.5">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold">{o.orderNumber}</span>
                  <span className="text-xs text-smoke">
                    {formatDate(o.createdAt)}
                  </span>
                </div>
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em]",
                    statusStyle[o.status],
                  )}
                >
                  {o.status}
                </span>
              </div>
              <ul className="divide-y divide-ink/5">
                {o.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-4 px-5 py-3">
                    <div className="relative h-14 w-11 shrink-0 overflow-hidden bg-parchment">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-xs text-smoke">
                        Size {item.size} · Qty {item.qty}
                      </p>
                    </div>
                    <p className="text-sm font-semibold">
                      {formatINR(item.price * item.qty)}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between border-t border-ink/10 px-5 py-3 text-sm">
                <span className="text-smoke">
                  Deliver to: {o.city}, {o.state} — {o.pincode}
                </span>
                <span className="font-bold">{formatINR(o.total)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
