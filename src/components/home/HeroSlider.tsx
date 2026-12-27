"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    id: "bridal",
    eyebrow: "The Royal Bridal Edit",
    title: "Timeless Kundan & Emerald Heirlooms",
    subtitle:
      "Hand-set polki chokers, freshwater pearls, and heirloom bridal suites designed for wedding memories that stay forever.",
    image: "/images/hero-bridal.jpg",
    ctaLabel: "Shop Bridal Edit",
    ctaHref: "/category/wedding",
    secondaryLabel: "Explore Necklaces",
    secondaryHref: "/category/necklaces",
  },
  {
    id: "festive",
    eyebrow: "Festive Glow Collection",
    title: "Antique Jhumkas & Enamel Bangles",
    subtitle:
      "Luminous champagne gold silhouettes crafted for Diwali nights, mehendi mornings, and joyous family celebrations.",
    image: "/images/hero-festive.jpg",
    ctaLabel: "Shop Festive",
    ctaHref: "/shop?occasion=Festive",
    secondaryLabel: "Buy 3 @ ₹1,199",
    secondaryHref: "/shop?maxPrice=999",
  },
  {
    id: "everyday",
    eyebrow: "Hallmarked 92.5 Silver",
    title: "Effortless Sparkle, Every Single Day",
    subtitle:
      "Hypoallergenic sterling silver pendants, dainty solitaire studs, and fine floral fragrances made for modern grace.",
    image: "/images/hero-everyday.jpg",
    ctaLabel: "Shop 92.5 Silver",
    ctaHref: "/category/silver-925",
    secondaryLabel: "View All Pieces",
    secondaryHref: "/shop",
  },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const current = SLIDES[index];

  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="relative min-h-[460px] w-full sm:min-h-[540px] lg:min-h-[600px]">
        {SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ivory/95 via-ivory/75 to-ivory/15 sm:via-ivory/65 lg:to-transparent" />
          </div>
        ))}

        <div className="relative z-10 mx-auto flex min-h-[460px] max-w-7xl items-center px-5 py-14 sm:min-h-[540px] md:px-8 lg:min-h-[600px]">
          <div className="max-w-xl animate-fade-up" key={current.id}>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-dark uppercase">
              {current.eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-[1.08] font-semibold tracking-[-0.01em] text-emerald-brand sm:text-5xl lg:text-6xl">
              {current.title}
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/85 sm:text-base">
              {current.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={current.ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-brand px-6 py-3 text-xs font-semibold tracking-[0.1em] text-ivory uppercase transition hover:bg-emerald-dark"
              >
                {current.ctaLabel}
                <ArrowRight className="h-3.5 w-3.5 text-gold-light" />
              </Link>
              <Link
                href={current.secondaryHref}
                className="inline-flex items-center rounded-full border border-emerald-brand/40 bg-ivory/80 px-6 py-3 text-xs font-semibold tracking-[0.08em] text-emerald-brand uppercase backdrop-blur-sm transition hover:border-emerald-brand hover:bg-ivory"
              >
                {current.secondaryLabel}
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <button
          type="button"
          onClick={() => setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-ivory/80 p-2 text-emerald-brand backdrop-blur-sm transition hover:bg-ivory md:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => setIndex((prev) => (prev + 1) % SLIDES.length)}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-ivory/80 p-2 text-emerald-brand backdrop-blur-sm transition hover:bg-ivory md:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === index ? "w-7 bg-emerald-brand" : "w-2 bg-emerald-brand/30 hover:bg-emerald-brand/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
