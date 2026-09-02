import { desc } from "drizzle-orm";
import { db } from "@/db";
import { orders } from "@/db/schema";
import { OrdersTable } from "@/components/admin/orders-table";

export const dynamic = "force-dynamic";
export const metadata = { title: "Orders — SMT Admin" };

export default async function AdminOrdersPage() {
  const all = await db.select().from(orders).orderBy(desc(orders.createdAt));

  const serialized = all.map((o) => ({
    id: o.id,
    orderNumber: o.orderNumber,
    status: o.status,
    customerName: o.customerName,
    phone: o.phone,
    address: o.address,
    city: o.city,
    state: o.state,
    pincode: o.pincode,
    items: o.items,
    total: o.total,
    createdAt: o.createdAt.toISOString(),
  }));

  const pending = all.filter((o) => o.status === "pending");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
            Orders
          </h1>
          <p className="mt-1 text-sm text-smoke">
            {all.length} total ·{" "}
            <span className="font-semibold text-amber-700">
              {pending.length} pending action
            </span>
          </p>
        </div>
      </div>
      <OrdersTable orders={serialized} />
    </div>
  );
}
