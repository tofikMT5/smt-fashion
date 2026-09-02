import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { AdminLoginForm } from "@/components/admin/login-form";
import { ShieldCheck } from "lucide-react";

export const metadata = { title: "Admin — SMT FASHION" };
export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getSession();
  if (session?.role === "admin") redirect("/admin");

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-4 py-16 text-ivory">
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-ivory/20">
        <ShieldCheck className="h-6 w-6" strokeWidth={1.5} />
      </span>
      <p className="mt-6 font-display text-2xl font-semibold tracking-[0.15em]">
        SMT FASHION
      </p>
      <h1 className="mt-2 text-sm uppercase tracking-[0.3em] text-ivory/50">
        Owner dashboard
      </h1>
      <div className="mt-8 flex w-full justify-center">
        <AdminLoginForm />
      </div>
      <Link
        href="/"
        className="mt-10 text-[11px] uppercase tracking-[0.25em] text-ivory/40 transition hover:text-ivory"
      >
        ← Back to store
      </Link>
    </div>
  );
}
