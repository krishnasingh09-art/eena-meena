"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Heart,
  LogOut,
  MapPin,
  Package,
  Smartphone,
  Trash2,
  User,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { PRODUCTS } from "@/lib/data/products";
import { INITIAL_ORDERS } from "@/lib/data/admin-mock";
import { ProductCard } from "@/components/product/ProductCard";
import { IndianPhoneSchema, OtpSchema } from "@/lib/validators";
import { formatINR } from "@/lib/utils";

function AccountInner() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "orders";
  const {
    customer,
    loginCustomer,
    logoutCustomer,
    wishlist,
    addresses,
    removeAddress,
  } = useStore();

  const [tab, setTab] = useState(initialTab);
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [err, setErr] = useState<string | null>(null);

  const wishProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  if (!customer) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-3xl border border-gold/40 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cream text-emerald-brand">
            <User className="h-6 w-6" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-emerald-brand">
            Welcome Back
          </h1>
          <p className="mt-1 text-xs text-muted">
            Sign in with your mobile number to view orders, saved wishlist & addresses.
          </p>

          <div className="mt-6 space-y-3 text-left">
            <div className="relative">
              <Smartphone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="tel"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="10-digit Indian mobile number"
                className="w-full rounded-full border border-line bg-ivory py-2.5 pl-10 pr-4 text-xs focus:border-emerald-brand focus:outline-none"
              />
            </div>

            {otpSent && (
              <input
                type="text"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="Enter 6-digit OTP (demo: any 6 digits)"
                className="w-full rounded-full border border-line bg-ivory px-4 py-2.5 text-center text-xs tracking-[0.2em] focus:border-emerald-brand focus:outline-none"
              />
            )}

            {err && <p className="text-xs text-rose-600">{err}</p>}

            {!otpSent ? (
              <button
                type="button"
                onClick={() => {
                  const res = IndianPhoneSchema.safeParse(phone);
                  if (!res.success) return setErr(res.error.issues[0].message);
                  setErr(null);
                  setOtpSent(true);
                }}
                className="w-full rounded-full bg-emerald-brand py-2.5 text-xs font-semibold tracking-wider text-ivory uppercase"
              >
                Send OTP
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  const res = OtpSchema.safeParse(otp);
                  if (!res.success) return setErr(res.error.issues[0].message);
                  setErr(null);
                  loginCustomer(phone, "Ananya Sharma");
                }}
                className="w-full rounded-full bg-gold py-2.5 text-xs font-semibold tracking-wider text-emerald-dark uppercase"
              >
                Verify & Sign In
              </button>
            )}
          </div>

          <p className="mt-5 text-[11px] text-muted">
            Also browse your <button type="button" onClick={() => setTab("wishlist")} className="underline">wishlist</button> or{" "}
            <Link href="/shop" className="text-emerald-brand underline">continue shopping</Link>.
          </p>
        </div>

        {/* Show wishlist even before login so the heart icon link always feels useful */}
        {wishProducts.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-4 text-center font-serif text-2xl text-emerald-brand">
              Your Saved Wishlist ({wishProducts.length})
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {wishProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="font-serif text-4xl font-medium text-emerald-brand">
            Namaste, {customer.name}
          </h1>
          <p className="text-xs text-muted">+91 {customer.phone}</p>
        </div>
        <button
          type="button"
          onClick={logoutCustomer}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-xs font-medium text-muted hover:text-rose-600"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { id: "orders", label: "Orders", icon: Package },
          { id: "wishlist", label: `Wishlist (${wishProducts.length})`, icon: Heart },
          { id: "addresses", label: "Addresses", icon: MapPin },
          { id: "profile", label: "Profile", icon: User },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition ${
              tab === id
                ? "bg-emerald-brand text-ivory"
                : "border border-line bg-white text-ink hover:border-gold"
            }`}
          >
            <Icon className="h-3.5 w-3.5" /> {label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === "orders" && (
          <div className="space-y-4">
            {INITIAL_ORDERS.slice(0, 2).map((ord) => (
              <div key={ord.id} className="rounded-2xl border border-line bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                  <div>
                    <p className="font-serif text-xl font-medium text-emerald-brand">
                      {ord.orderNumber}
                    </p>
                    <p className="text-xs text-muted">{ord.createdAt} · {ord.paymentMethod}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-emerald-brand">
                      {ord.status}
                    </span>
                    <span className="text-sm font-semibold text-ink">{formatINR(ord.total)}</span>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px]">
                  {["Placed", "Packed", "Shipped", "Out for delivery", "Delivered"].map((step, i) => {
                    const reached = ["Placed", "Packed", "Shipped", "Out for delivery", "Delivered"].indexOf(ord.status) >= i;
                    return (
                      <span
                        key={step}
                        className={`rounded-full px-2.5 py-1 ${
                          reached ? "bg-emerald-brand text-ivory" : "bg-cream text-muted"
                        }`}
                      >
                        {step}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "wishlist" && (
          wishProducts.length === 0 ? (
            <p className="text-sm text-muted">No saved pieces yet.</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {wishProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )
        )}

        {tab === "addresses" && (
          <div className="grid gap-4 md:grid-cols-2">
            {addresses.map((a) => (
              <div key={a.id} className="rounded-2xl border border-line bg-white p-5">
                <div className="flex items-start justify-between">
                  <p className="font-serif text-xl font-medium text-ink">{a.name}</p>
                  <button
                    type="button"
                    onClick={() => removeAddress(a.id)}
                    className="text-muted hover:text-rose-600"
                    aria-label="Delete address"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {a.addressLine}
                  {a.landmark ? `, ${a.landmark}` : ""}
                  <br />
                  {a.city}, {a.state} — {a.pincode}
                  <br />
                  Phone: +91 {a.phone}
                </p>
              </div>
            ))}
          </div>
        )}

        {tab === "profile" && (
          <div className="max-w-md rounded-2xl border border-line bg-white p-6 text-sm">
            <p className="text-muted">Full Name</p>
            <p className="font-medium text-ink">{customer.name}</p>
            <p className="mt-4 text-muted">Mobile Number</p>
            <p className="font-medium text-ink">+91 {customer.phone}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm text-muted">Loading account...</div>}>
      <AccountInner />
    </Suspense>
  );
}
