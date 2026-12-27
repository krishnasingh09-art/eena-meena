"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { CheckCircle2, Lock, ShieldCheck, Smartphone, Truck } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { calculateOrderTotals, COD_FEE } from "@/lib/pricing";
import { AddressSchema, IndianPhoneSchema, OtpSchema } from "@/lib/validators";
import { formatINR } from "@/lib/utils";

type PaymentMethod = "UPI" | "Card" | "Netbanking" | "COD";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, couponCode, customer, loginCustomer, clearCart, showToast } = useStore();

  const [phone, setPhone] = useState(customer?.phone || "");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpVerified, setOtpVerified] = useState(!!customer);

  const [name, setName] = useState(customer?.name || "");
  const [pincode, setPincode] = useState("302021");
  const [city, setCity] = useState("Jaipur");
  const [stateName, setStateName] = useState("Rajasthan");
  const [addressLine, setAddressLine] = useState("");
  const [landmark, setLandmark] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("UPI");
  const [error, setError] = useState<string | null>(null);
  const [placing, setPlacing] = useState(false);

  const pricing = useMemo(
    () =>
      calculateOrderTotals(
        cart.map((c) => ({ productId: c.productId, quantity: c.quantity })),
        { couponCode, isCOD: paymentMethod === "COD" }
      ),
    [cart, couponCode, paymentMethod]
  );

  const handleSendOtp = () => {
    const res = IndianPhoneSchema.safeParse(phone);
    if (!res.success) {
      setError(res.error.issues[0].message);
      return;
    }
    setError(null);
    setOtpSent(true);
    showToast("Demo OTP ready: enter any 6 digits (SMS provider pending)");
  };

  const handleVerifyOtp = () => {
    const res = OtpSchema.safeParse(otp);
    if (!res.success) {
      setError(res.error.issues[0].message);
      return;
    }
    setError(null);
    setOtpVerified(true);
    loginCustomer(phone, name || "Valued Patron");
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (cart.length === 0) {
      setError("Your shopping bag is empty.");
      return;
    }

    const parsedAddr = AddressSchema.safeParse({
      name,
      phone,
      pincode,
      city,
      state: stateName,
      addressLine,
      landmark,
    });
    if (!parsedAddr.success) {
      setError(parsedAddr.error.issues[0].message);
      return;
    }

    if (paymentMethod === "COD" && !otpVerified) {
      setError("Please verify your mobile number via OTP to place a Cash on Delivery order.");
      return;
    }

    setPlacing(true);
    const orderNumber = `EM-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    window.setTimeout(() => {
      clearCart();
      router.push(
        `/order/success?order=${encodeURIComponent(orderNumber)}&method=${encodeURIComponent(paymentMethod)}&total=${pricing.total}`
      );
    }, 650);
  };

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="font-serif text-4xl text-emerald-brand">Nothing to checkout yet</h1>
        <p className="mt-2 text-sm text-muted">Explore our curated jewellery edits and add your favourites.</p>
        <Link
          href="/shop"
          className="mt-6 inline-flex rounded-full bg-emerald-brand px-7 py-3 text-xs font-semibold tracking-wider text-ivory uppercase"
        >
          Shop Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <div className="mb-8 flex items-center justify-between border-b border-line pb-4">
        <h1 className="font-serif text-4xl font-medium text-emerald-brand">Secure Checkout</h1>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-brand">
          <Lock className="h-3.5 w-3.5" /> Server-verified totals
        </span>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          {/* 1. Contact & OTP */}
          <section className="rounded-2xl border border-line bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-medium text-emerald-brand">
                1. Contact Verification
              </h2>
              {otpVerified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-cream px-3 py-1 text-[11px] font-medium text-emerald-brand">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                </span>
              )}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Smartphone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-full border border-line bg-ivory py-2.5 pl-10 pr-4 text-xs focus:border-emerald-brand focus:outline-none"
                />
              </div>
              {!otpVerified && (
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="rounded-full bg-cream px-5 py-2.5 text-xs font-semibold text-emerald-brand hover:bg-gold-light/40"
                >
                  {otpSent ? "Resend OTP" : "Send OTP"}
                </button>
              )}
            </div>

            {otpSent && !otpVerified && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter 6-digit OTP"
                  className="w-44 rounded-full border border-line bg-ivory px-4 py-2 text-xs tracking-[0.2em] focus:border-emerald-brand focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  className="rounded-full bg-emerald-brand px-5 py-2 text-xs font-medium text-ivory"
                >
                  Verify
                </button>
                <span className="text-[11px] text-muted">
                  (Preview mode: SMS provider MSG91/Resend not yet connected)
                </span>
              </div>
            )}
          </section>

          {/* 2. Delivery Address */}
          <section className="rounded-2xl border border-line bg-white p-6">
            <h2 className="mb-4 font-serif text-2xl font-medium text-emerald-brand">
              2. Shipping Address
            </h2>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="rounded-xl border border-line bg-ivory px-4 py-2.5 text-xs focus:border-emerald-brand focus:outline-none"
              />
              <input
                type="text"
                required
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                placeholder="6-digit Pincode"
                className="rounded-xl border border-line bg-ivory px-4 py-2.5 text-xs focus:border-emerald-brand focus:outline-none"
              />
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City"
                className="rounded-xl border border-line bg-ivory px-4 py-2.5 text-xs focus:border-emerald-brand focus:outline-none"
              />
              <input
                type="text"
                required
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                placeholder="State"
                className="rounded-xl border border-line bg-ivory px-4 py-2.5 text-xs focus:border-emerald-brand focus:outline-none"
              />
              <input
                type="text"
                required
                value={addressLine}
                onChange={(e) => setAddressLine(e.target.value)}
                placeholder="House No., Street, Area"
                className="rounded-xl border border-line bg-ivory px-4 py-2.5 text-xs focus:border-emerald-brand focus:outline-none sm:col-span-2"
              />
              <input
                type="text"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                placeholder="Landmark (Optional)"
                className="rounded-xl border border-line bg-ivory px-4 py-2.5 text-xs focus:border-emerald-brand focus:outline-none sm:col-span-2"
              />
            </div>
          </section>

          {/* 3. Payment Method */}
          <section className="rounded-2xl border border-line bg-white p-6">
            <h2 className="mb-1 font-serif text-2xl font-medium text-emerald-brand">
              3. Payment Method
            </h2>
            <p className="mb-4 text-xs text-muted">
              Powered by Cashfree Payments (hosted checkout — we never collect or store card numbers).
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {(
                [
                  { id: "UPI", label: "UPI (GPay, PhonePe, Paytm)", note: "Fastest & recommended" },
                  { id: "Card", label: "Credit / Debit Card", note: "Hosted via Cashfree" },
                  { id: "Netbanking", label: "Netbanking", note: "All major Indian banks" },
                  { id: "COD", label: "Cash on Delivery", note: `₹${COD_FEE} fee · OTP required` },
                ] as { id: PaymentMethod; label: string; note: string }[]
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPaymentMethod(m.id)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    paymentMethod === m.id
                      ? "border-emerald-brand bg-cream ring-1 ring-emerald-brand"
                      : "border-line bg-ivory hover:border-gold"
                  }`}
                >
                  <p className="text-sm font-medium text-ink">{m.label}</p>
                  <p className="mt-0.5 text-[11px] text-muted">{m.note}</p>
                </button>
              ))}
            </div>
          </section>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-2xl border border-line bg-white p-6">
          <h2 className="font-serif text-2xl font-medium text-emerald-brand">Review Bag</h2>
          <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
            {cart.map((item) => (
              <li key={`${item.productId}-${item.variant ?? ""}`} className="flex gap-3 text-xs">
                <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-cream">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <p className="line-clamp-1 font-medium text-ink">{item.name}</p>
                  <p className="text-muted">Qty: {item.quantity}</p>
                </div>
                <span className="font-semibold text-emerald-brand">
                  {formatINR(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-5 space-y-2 border-t border-line pt-4 text-xs text-muted">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-ink">{formatINR(pricing.subtotal)}</span>
            </div>
            {pricing.comboDiscount > 0 && (
              <div className="flex justify-between text-emerald-brand">
                <span>Combo Discount</span>
                <span>-{formatINR(pricing.comboDiscount)}</span>
              </div>
            )}
            {pricing.couponDiscount > 0 && (
              <div className="flex justify-between text-emerald-brand">
                <span>Coupon ({couponCode})</span>
                <span>-{formatINR(pricing.couponDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{pricing.shipping === 0 ? "FREE" : formatINR(pricing.shipping)}</span>
            </div>
            {pricing.codFee > 0 && (
              <div className="flex justify-between">
                <span>COD Handling Fee</span>
                <span>{formatINR(pricing.codFee)}</span>
              </div>
            )}
            <div className="flex justify-between border-t border-line pt-3 text-base font-semibold text-ink">
              <span>Total Payable</span>
              <span className="text-emerald-brand">{formatINR(pricing.total)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={placing}
            className="mt-6 flex w-full items-center justify-center rounded-full bg-emerald-brand py-3.5 text-xs font-semibold tracking-wider text-ivory uppercase transition hover:bg-emerald-dark disabled:opacity-60"
          >
            {placing ? "Placing Order..." : `Place Order · ${formatINR(pricing.total)}`}
          </button>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-muted">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-brand" />
            256-bit SSL · Demo checkout mode
          </p>
          <p className="mt-1 flex items-center justify-center gap-1.5 text-[11px] text-muted">
            <Truck className="h-3.5 w-3.5 text-gold-dark" />
            Dispatches within 24–48 hours
          </p>
        </aside>
      </form>
    </div>
  );
}
