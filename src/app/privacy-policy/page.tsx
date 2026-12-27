import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-14 text-sm leading-relaxed text-ink/85 md:px-6">
      <h1 className="font-serif text-4xl font-semibold text-emerald-brand">Privacy Policy</h1>
      <p>Eena Meena respects your privacy. We collect only the contact, shipping, and order details required to fulfill your jewellery orders and provide customer support.</p>
      <p>We never store card numbers or sensitive banking credentials; online payments are processed exclusively through Cashfree&apos;s PCI-DSS compliant checkout.</p>
    </div>
  );
}
