import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-14 text-sm leading-relaxed text-ink/85 md:px-6">
      <h1 className="font-serif text-4xl font-semibold text-emerald-brand">Terms &amp; Conditions</h1>
      <p>All prices displayed on eenameena.com are in Indian Rupees (INR) and inclusive of applicable GST. Orders are confirmed only after server-side price and payment verification.</p>
      <p>Promotional coupons and combo offers cannot be combined unless explicitly stated and are subject to availability and expiration dates.</p>
    </div>
  );
}
