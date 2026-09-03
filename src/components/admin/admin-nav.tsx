"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  Store,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/categories", label: "Categories", icon: Package },
];

export function AdminNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav className="flex flex-col gap-1">
      {items.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={cn(
              "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition",
              active
                ? "bg-ivory text-ink"
                : "text-ivory/60 hover:bg-ivory/10 hover:text-ivory",
            )}
          >
            <item.icon className="h-4.5 w-4.5 shrink-0" strokeWidth={1.5} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* mobile topbar trigger */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Open admin menu"
        className="fixed left-4 top-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-ink text-ivory shadow-lg lg:hidden"
      >
        <Menu className="h-5 w-5" strokeWidth={1.5} />
      </button>

      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-ink p-6 text-ivory lg:flex">
        <Link href="/admin" className="px-2">
          <p className="font-display text-lg font-semibold tracking-[0.15em]">
            SMT FASHION
          </p>
          <p className="mt-0.5 text-[10px] uppercase tracking-[0.3em] text-ivory/40">
            Owner dashboard
          </p>
        </Link>
        <div className="mt-8">{nav}</div>
        <div className="mt-auto">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-ivory/60 transition hover:bg-ivory/10 hover:text-ivory"
          >
            <Store className="h-4.5 w-4.5" strokeWidth={1.5} />
            View store
          </Link>
        </div>
      </aside>

      {/* mobile drawer */}
      {open && (
        <>
          <div
            className="fixed inset-0 z-40 bg-ink/50 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-ink p-6 text-ivory lg:hidden">
            <div className="flex items-center justify-between">
              <p className="font-display text-lg font-semibold tracking-[0.15em]">
                SMT FASHION
              </p>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-1">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-8">{nav}</div>
            <div className="mt-auto">
              <Link
                href="/"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-ivory/60 transition hover:bg-ivory/10"
              >
                <Store className="h-4.5 w-4.5" strokeWidth={1.5} />
                View store
              </Link>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
