import Link from "next/link";
import { CheckCircle2, PackageCheck, Sparkles } from "lucide-react";
import { formatINR } from "@/lib/utils";

export default async function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; method?: string; total?: string }>;
}) {
  const params = await searchParams;
  const orderNumber = params.order || "EM-2026-DEMO";
  const method = params.method || "UPI";
  const total = Number(params.total || 0);

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <div className="rounded-3xl border border-gold/40 bg-white p-8 shadow-sm md:p-12">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-cream text-emerald-brand ring-1 ring-gold/50">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
          Order Confirmed
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-emerald-brand">
          Thank you for your order!
        </h1>
        <p className="mt-2 text-sm text-muted">
          Our Jaipur atelier is carefully preparing your keepsake box.
        </p>

        <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl bg-cream p-4 text-left text-xs">
          <div>
            <p className="text-muted">Order Number</p>
            <p className="mt-0.5 font-semibold text-ink">{orderNumber}</p>
          </div>
          <div>
            <p className="text-muted">Payment</p>
            <p className="mt-0.5 font-semibold text-ink">{method}</p>
          </div>
          <div>
            <p className="text-muted">Total</p>
            <p className="mt-0.5 font-semibold text-emerald-brand">
              {total > 0 ? formatINR(total) : "Paid"}
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted">
          <PackageCheck className="h-4 w-4 text-emerald-brand" />
          <span>Demo note: Connect Cashfree & Shiprocket keys in `.env.local` for live billing and tracking.</span>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/account"
            className="rounded-full bg-emerald-brand px-6 py-2.5 text-xs font-semibold tracking-wider text-ivory uppercase"
          >
            Track in Account
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-brand px-6 py-2.5 text-xs font-semibold tracking-wider text-emerald-brand uppercase"
          >
            <Sparkles className="h-3.5 w-3.5" /> Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
