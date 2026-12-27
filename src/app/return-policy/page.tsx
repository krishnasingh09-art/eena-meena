import type { Metadata } from "next";

export const metadata: Metadata = { title: "Return & Exchange Policy" };

export default function ReturnPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-14 text-sm leading-relaxed text-ink/85 md:px-6">
      <h1 className="font-serif text-4xl font-semibold text-emerald-brand">15-Day Easy Returns</h1>
      <p>If a piece doesn&apos;t quite match your outfit, you may request a return or exchange within <strong>15 days of delivery</strong>.</p>
      <p>Items must be unworn, in their original keepsake box with price tags intact. Once inspected, prepaid refunds are credited within 5–7 business days.</p>
    </div>
  );
}
