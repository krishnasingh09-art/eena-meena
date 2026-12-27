"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { RotateCcw, Sparkles } from "lucide-react";
import { getProducts } from "@/lib/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import type { OccasionTag, StyleTag } from "@/lib/types";

const OCCASION_CHOICES: { label: OccasionTag; note: string }[] = [
  { label: "Wedding", note: "Bridal, sangeet & reception" },
  { label: "Festive", note: "Diwali, puja & family gatherings" },
  { label: "Party", note: "Cocktails, dinners & birthdays" },
  { label: "Casual", note: "Workwear, brunch & everyday grace" },
];

const VIBE_CHOICES: { label: StyleTag; note: string }[] = [
  { label: "Kundan", note: "Royal uncut glass & pearls" },
  { label: "Temple", note: "Antique sculpted heritage gold" },
  { label: "American Diamond", note: "Sleek modern brilliance" },
  { label: "92.5 Silver", note: "Minimalist hallmarked elegance" },
];

export function PerfectPieceQuiz() {
  const [occasion, setOccasion] = useState<OccasionTag | null>(null);
  const [style, setStyle] = useState<StyleTag | null>(null);

  const recommendations = useMemo(() => {
    if (!occasion || !style) return [];
    const exact = getProducts({ occasion, style });
    if (exact.length >= 3) return exact.slice(0, 4);
    const byOccasion = getProducts({ occasion });
    const merged = [...exact];
    for (const p of byOccasion) {
      if (!merged.some((m) => m.id === p.id)) merged.push(p);
    }
    return merged.slice(0, 4);
  }, [occasion, style]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <div className="overflow-hidden rounded-3xl border border-gold/40 bg-cream/75 p-6 md:p-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
            <Sparkles className="h-3.5 w-3.5" /> Personal Stylist
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-emerald-brand md:text-4xl">
            Find Your Perfect Piece
          </h2>
          <p className="mt-2 text-sm text-muted">
            Tell us your occasion and aesthetic in two taps—we&apos;ll curate pieces crafted just for your look.
          </p>
        </div>

        {/* Step 1 */}
        <div className="mt-8">
          <p className="mb-3 text-center text-xs font-semibold tracking-wider text-emerald-brand uppercase">
            1. What&apos;s the occasion?
          </p>
          <div className="mx-auto grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {OCCASION_CHOICES.map((c) => {
              const active = occasion === c.label;
              return (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => setOccasion(c.label)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-emerald-brand bg-emerald-brand text-ivory shadow-md"
                      : "border-line bg-white text-ink hover:border-gold"
                  }`}
                >
                  <p className="font-serif text-xl font-medium">{c.label}</p>
                  <p className={`mt-1 text-[11px] ${active ? "text-ivory/80" : "text-muted"}`}>
                    {c.note}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2 */}
        {occasion && (
          <div className="mt-7 animate-fade-up">
            <p className="mb-3 text-center text-xs font-semibold tracking-wider text-emerald-brand uppercase">
              2. Pick your jewellery aesthetic
            </p>
            <div className="mx-auto grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
              {VIBE_CHOICES.map((v) => {
                const active = style === v.label;
                return (
                  <button
                    key={v.label}
                    type="button"
                    onClick={() => setStyle(v.label)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      active
                        ? "border-gold bg-ivory ring-2 ring-gold"
                        : "border-line bg-white text-ink hover:border-gold"
                    }`}
                  >
                    <p className="font-serif text-lg font-medium text-emerald-brand">{v.label}</p>
                    <p className="mt-1 text-[11px] text-muted">{v.note}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Results */}
        {occasion && style && (
          <div className="mt-9 animate-fade-up">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-t border-gold/30 pt-6">
              <p className="font-serif text-2xl text-emerald-brand">
                Curated for your <span className="italic">{occasion}</span> · {style} edit
              </p>
              <button
                type="button"
                onClick={() => {
                  setOccasion(null);
                  setStyle(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-1.5 text-xs font-medium text-muted hover:text-emerald-brand"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Start Over
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {recommendations.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            <div className="mt-6 text-center">
              <Link
                href={`/shop?occasion=${encodeURIComponent(occasion)}&style=${encodeURIComponent(style)}`}
                className="inline-flex rounded-full bg-emerald-brand px-6 py-2.5 text-xs font-semibold tracking-wider text-ivory uppercase transition hover:bg-emerald-dark"
              >
                See Full {occasion} Edit
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
