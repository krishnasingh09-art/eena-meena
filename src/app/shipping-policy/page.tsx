import type { Metadata } from "next";

export const metadata: Metadata = { title: "Shipping Policy" };

export default function ShippingPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-14 text-sm leading-relaxed text-ink/85 md:px-6">
      <h1 className="font-serif text-4xl font-semibold text-emerald-brand">Shipping Policy</h1>
      <p>We offer <strong>free insured shipping</strong> on all orders above ₹499 across India. Orders below ₹499 carry a flat ₹59 shipping charge.</p>
      <p>Orders are packed with care at our Jaipur warehouse and dispatched within 24–48 business hours. Tracking links are shared via SMS/WhatsApp once shipped via Shiprocket.</p>
    </div>
  );
}
