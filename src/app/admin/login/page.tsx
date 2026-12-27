"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Lock, ShieldCheck, Sparkles } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import type { AdminRole } from "@/lib/types";

export default function AdminLoginPage() {
  const router = useRouter();
  const { loginAdmin } = useStore();
  const [email, setEmail] = useState("founder@eenameena.com");
  const [role, setRole] = useState<AdminRole>("admin");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAdmin(email.trim() || "founder@eenameena.com", role);
    router.push("/admin");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-gold/40 bg-ivory p-8 shadow-xl">
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-brand text-gold-light">
            <Lock className="h-5 w-5" />
          </div>
          <p className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.22em] text-gold-dark uppercase">
            <Sparkles className="h-3 w-3" /> Eena Meena Backoffice
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-emerald-brand">
            Admin Sign In
          </h1>
          <p className="mt-1 text-xs text-muted">
            Demo access with server-ready RBAC roles (connect Better Auth + Neon in `.env.local`).
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-ink">Work Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-xs focus:border-emerald-brand focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-ink">Preview Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as AdminRole)}
              className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-xs focus:border-emerald-brand focus:outline-none"
            >
              <option value="admin">Admin (Full access)</option>
              <option value="catalog_manager">Catalog Manager (Products, Import, Inventory)</option>
              <option value="store_staff">Store Staff (Orders & Inventory view)</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-emerald-brand py-3 text-xs font-semibold tracking-wider text-ivory uppercase transition hover:bg-emerald-dark"
          >
            Enter Admin Panel
          </button>
        </form>

        <div className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-muted">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-brand" />
          Deny-by-default RBAC &amp; audit-logged actions
        </div>

        <p className="mt-4 text-center text-xs">
          <Link href="/" className="text-emerald-brand underline underline-offset-2">
            ← Back to Storefront
          </Link>
        </p>
      </div>
    </div>
  );
}
