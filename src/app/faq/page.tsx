import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs",
};

const FAQS = [
  {
    q: "How long does delivery take across India?",
    a: "Orders dispatch within 24–48 business hours from Jaipur. Metro cities receive delivery in 3–4 days, and rest of India in 5–7 days.",
  },
  {
    q: "Is Cash on Delivery (COD) available?",
    a: "Yes, COD is available across most Indian pincodes for a ₹49 handling fee and requires OTP verification of your mobile number.",
  },
  {
    q: "What is your return & exchange policy?",
    a: "We offer hassle-free 15-day returns and exchanges for unused pieces returned in their original packaging with tags intact.",
  },
  {
    q: "Is your jewellery safe for sensitive skin?",
    a: "Yes. Every piece is nickel-free and lead-free with hypoallergenic brass or 92.5 sterling silver base metal.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 md:px-6">
      <h1 className="font-serif text-4xl font-semibold text-emerald-brand">
        Frequently Asked Questions
      </h1>
      <div className="mt-8 space-y-3">
        {FAQS.map((f) => (
          <details key={f.q} className="rounded-2xl border border-line bg-white p-5">
            <summary className="cursor-pointer font-serif text-xl font-medium text-ink">{f.q}</summary>
            <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
