"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, Lock, ArrowRight } from "lucide-react";

export function AdminLoginForm() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed.");
        return;
      }
      if (data.role !== "admin") {
        setError("This account does not have admin access.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="w-full max-w-sm space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.25em] text-ivory/50">
          Admin email
        </span>
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="owner@smtfashion.com"
          className="w-full border border-ivory/20 bg-ivory/5 px-4 py-3.5 text-sm text-ivory placeholder:text-ivory/30"
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.25em] text-ivory/50">
          Password
        </span>
        <input
          type="password"
          required
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          placeholder="••••••••"
          className="w-full border border-ivory/20 bg-ivory/5 px-4 py-3.5 text-sm text-ivory placeholder:text-ivory/30"
        />
      </label>

      {error && (
        <p className="border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 bg-ivory py-4 text-xs font-bold uppercase tracking-[0.25em] text-ink transition hover:bg-sand disabled:opacity-60"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <>
            <Lock className="h-4 w-4" /> Enter dashboard
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
