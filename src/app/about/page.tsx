import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story",
  description: "The heritage craftsmanship and boutique ethos behind Eena Meena.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 md:px-6">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">Our Atelier</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-emerald-brand md:text-5xl">
        Crafted for the Quiet Radiance of Indian Women
      </h1>
      <div className="my-6 gold-divider" />
      <div className="space-y-4 text-sm leading-relaxed text-ink/85">
        <p>
          Born out of a love for timeless Jaipur karigari and modern silhouettes, <strong>Eena Meena</strong> brings
          boutique-grade Kundan, Temple, Oxidised, and hallmarked 92.5 Sterling Silver jewellery directly to your dressing table.
        </p>
        <p>
          Every piece is finished in soft champagne gold tones, sealed with skin-safe, nickel-free anti-tarnish protection,
          and thoughtfully packed in our signature emerald &amp; gold keepsake box so every unboxing feels celebratory.
        </p>
      </div>
    </div>
  );
}
