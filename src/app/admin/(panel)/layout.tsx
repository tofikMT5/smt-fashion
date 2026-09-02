import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { AdminNav } from "@/components/admin/admin-nav";
import { LogoutButton } from "@/components/logout-button";

export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("/admin/login");

  return (
    <div className="min-h-screen bg-[#f1ede5]">
      <AdminNav />
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-ink/10 bg-[#f1ede5]/85 px-4 py-3.5 backdrop-blur-xl sm:px-8 lg:px-10">
          <p className="pl-12 text-sm font-semibold lg:pl-0">
            Welcome back, <span className="text-bronze">{session.name.split(" ")[0]}</span>
          </p>
          <LogoutButton />
        </header>
        <main className="px-4 py-8 sm:px-8 lg:px-10">{children}</main>
      </div>
    </div>
  );
}
