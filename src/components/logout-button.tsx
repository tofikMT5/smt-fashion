"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogOut, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function LogoutButton({ className, dark }: { className?: string; dark?: boolean }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const logout = async () => {
    setLoading(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  };

  return (
    <button
      onClick={logout}
      disabled={loading}
      className={cn(
        "flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] transition",
        dark ? "text-ivory/60 hover:text-ivory" : "text-smoke hover:text-ink",
        className,
      )}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <LogOut className="h-4 w-4" strokeWidth={1.5} />
      )}
      Log out
    </button>
  );
}
