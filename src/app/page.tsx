import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Gem,
  Play,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { HeroSlider } from "@/components/home/HeroSlider";
import { PerfectPieceQuiz } from "@/components/home/PerfectPieceQuiz";
import { ProductCard } from "@/components/product/ProductCard";
import { CATEGORIES, OCCASIONS, PRODUCTS, STYLES } from "@/lib/data/products";

const REELS = [
  {
    id: "reel-1",
    title: "How to layer your Bridal Kundan Choker",
    views: "48.2K",
    image: "/images/hero-bridal.jpg",
    href: "/product/noor-kundan-emerald-pearl-choker",
  },
  {
    id: "reel-2",
    title: "5-second Festive Jhumka Glow-Up",
    views: "32.9K",
    image: "/images/earrings.jpg",
    href: "/product/gulbahar-blush-pearl-jhumkas",
  },
  {
    id: "reel-3",
    title: "Stacking Emerald Kadas for Sangeet",
    views: "29.4K",
    image: "/images/bangles.jpg",
    href: "/product/maharani-emerald-kundan-bangles-set-4",
  },
  {
    id: "reel-4",
    title: "Inside our Zardozi Ivory Potli",
    views: "61.0K",
    image: "/images/bags.jpg",
    href: "/product/chandni-zardozi-ivory-silk-potli",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "The Noor Kundan choker looks genuinely heirloom-grade. I wore it to my cousin's wedding in Udaipur and everyone asked which jeweller crafted it!",
    name: "Ananya Sharma",
    city: "Jaipur",
  },
  {
    quote:
      "Finally a fashion jewellery brand where the gold tone is soft champagne and never brassy. Packaging felt like unwrapping a luxury perfume.",
    name: "Neha Kulkarni",
    city: "Pune",
  },
  {
    quote:
      "Ordered the 92.5 Silver solitaire set for daily office wear. Zero irritation on my sensitive skin and arrived in Mumbai within 3 days.",
    name: "Meera Menon",
    city: "Mumbai",
  },
];

export default function HomePage() {
  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);
  const homeCategories = CATEGORIES.slice(0, 6);

  return (
    <div className="pb-6">
      {/* 1. Hero Slider */}
      <HeroSlider />

      {/* 2. Shop by Category (Arched Tiles) */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
              Curated Edits
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium text-emerald-brand md:text-4xl">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden items-center gap-1.5 text-xs font-semibold tracking-wider text-emerald-brand uppercase hover:text-gold-dark sm:inline-flex"
          >
            View All <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {homeCategories.map((cat) => (
            <Link key={cat.slug} href={`/category/${cat.slug}`} className="group text-center">
              <div className="arch-tile relative aspect-[3/4] overflow-hidden border border-gold/30 bg-cream transition duration-500 group-hover:-translate-y-1 group-hover:border-gold">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 50vw, 17vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="mt-3 font-serif text-xl font-medium text-ink transition group-hover:text-emerald-brand">
                {cat.name}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4"><div className="gold-divider" /></div>

      {/* 3. New Arrivals */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
              Fresh from the Atelier
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium text-emerald-brand md:text-4xl">
              New Arrivals
            </h2>
          </div>
          <Link
            href="/shop?sort=new"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-emerald-brand uppercase hover:text-gold-dark"
          >
            Explore New <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {newArrivals.map((p, idx) => (
            <ProductCard key={p.id} product={p} priority={idx < 2} />
          ))}
        </div>
      </section>

      {/* 7. Shop by Budget */}
      <section className="bg-cream/80 py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-6 text-center">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
              Thoughtful Gifting & Everyday Treats
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium text-emerald-brand md:text-4xl">
              Shop by Budget
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { label: "Under ₹499", sub: "Rings, oxidised studs & festive charms", href: "/shop?maxPrice=499" },
              { label: "Under ₹999", sub: "Blush jhumkas, layered pearls & EDP mists", href: "/shop?maxPrice=999" },
              { label: "Under ₹1,499", sub: "Emerald kadas, potlis & 92.5 silver sets", href: "/shop?maxPrice=1499" },
            ].map((b) => (
              <Link
                key={b.label}
                href={b.href}
                className="group flex items-center justify-between rounded-2xl border border-gold/40 bg-ivory p-6 transition hover:-translate-y-0.5 hover:border-emerald-brand hover:shadow-md"
              >
                <div>
                  <p className="font-serif text-3xl font-semibold text-emerald-brand">{b.label}</p>
                  <p className="mt-1 text-xs text-muted">{b.sub}</p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-emerald-brand transition group-hover:bg-emerald-brand group-hover:text-ivory">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Best Sellers */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
              Most Loved by Patrons
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium text-emerald-brand md:text-4xl">
              Best Sellers
            </h2>
          </div>
          <Link
            href="/shop?sort=popular"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-emerald-brand uppercase hover:text-gold-dark"
          >
            View All <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 5. Shop by Occasion */}
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <div className="mb-8 text-center">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
            Dressed for Every Moment
          </p>
          <h2 className="mt-1 font-serif text-3xl font-medium text-emerald-brand md:text-4xl">
            Shop by Occasion
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {OCCASIONS.map((occ) => (
            <Link
              key={occ.slug}
              href={`/shop?occasion=${encodeURIComponent(occ.tag)}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-cream"
            >
              <Image
                src={occ.image}
                alt={occ.tag}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-dark/85 via-emerald-dark/20 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 text-ivory">
                <p className="font-serif text-2xl font-medium">{occ.tag}</p>
                <p className="text-xs text-ivory/80">{occ.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Shop by Style */}
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
              Signature Craftsmanship
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium text-emerald-brand md:text-4xl">
              Shop by Style
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {STYLES.map((st) => (
            <Link
              key={st.slug}
              href={`/shop?style=${encodeURIComponent(st.tag)}`}
              className="group rounded-2xl border border-line bg-white p-3 transition hover:border-gold hover:shadow-sm"
            >
              <div className="relative aspect-square overflow-hidden rounded-xl bg-cream">
                <Image
                  src={st.image}
                  alt={st.tag}
                  fill
                  sizes="20vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-2.5 text-center font-serif text-lg font-medium text-emerald-brand">
                {st.tag}
              </p>
              <p className="text-center text-[11px] text-muted">{st.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Interactive Mini Quiz */}
      <PerfectPieceQuiz />

      {/* 9. Instagram Reels Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
              <Camera className="h-3.5 w-3.5" /> @eenameena.official
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium text-emerald-brand md:text-4xl">
              Shop the Reels
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {REELS.map((reel) => (
            <Link
              key={reel.id}
              href={reel.href}
              className="group relative aspect-[9/14] overflow-hidden rounded-2xl bg-cream"
            >
              <Image
                src={reel.image}
                alt={reel.title}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/10" />
              <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-emerald-brand shadow-lg transition group-hover:scale-110">
                <Play className="ml-0.5 h-5 w-5 fill-emerald-brand" />
              </span>
              <div className="absolute inset-x-3.5 bottom-3.5 text-ivory">
                <p className="line-clamp-2 text-xs font-medium">{reel.title}</p>
                <p className="mt-1 text-[10px] text-gold-light">{reel.views} views · Shop look →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 10. Customer Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="mb-8 text-center">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
            Voices of Grace
          </p>
          <h2 className="mt-1 font-serif text-3xl font-medium text-emerald-brand md:text-4xl">
            Loved Across India
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.name}
              className="flex flex-col rounded-2xl border border-line bg-white p-6"
            >
              <div className="mb-3 flex gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold" />
                ))}
              </div>
              <p className="flex-1 font-serif text-lg leading-relaxed text-ink italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-4 text-xs font-medium text-emerald-brand">
                {t.name} <span className="font-normal text-muted">· {t.city}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 11. Trust Strip */}
      <section className="mx-auto max-w-7xl px-4 pt-6 md:px-6">
        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-gold/40 bg-cream/80 p-6 md:grid-cols-4">
          {[
            { icon: Truck, title: "Free Shipping", desc: "On all orders above ₹499" },
            { icon: RotateCcw, title: "15-Day Easy Returns", desc: "Hassle-free doorstep pickup" },
            { icon: ShieldCheck, title: "Secure Payments", desc: "UPI, Cards, Netbanking & COD" },
            { icon: Gem, title: "Skin-Safe Quality", desc: "Nickel-free & anti-tarnish care" },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center text-center">
              <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-ivory text-emerald-brand ring-1 ring-gold/40">
                <Icon className="h-5 w-5" />
              </div>
              <p className="font-serif text-lg font-medium text-emerald-brand">{title}</p>
              <p className="text-xs text-muted">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
