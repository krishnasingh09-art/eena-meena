"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Check,
  Gift,
  Heart,
  MessageCircle,
  RotateCcw,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import type { Product } from "@/lib/types";
import { SAMPLE_REVIEWS, getAddonProducts, getRelatedProducts } from "@/lib/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { useStore } from "@/components/providers/StoreProvider";
import { PincodeSchema } from "@/lib/validators";
import { formatINR, getEstimatedDeliveryDate, sanitizeText } from "@/lib/utils";

export function ProductDetailClient({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted, showToast } = useStore();
  const wished = isWishlisted(product.id);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(
    product.variants?.[0]?.label
  );
  const [isGift, setIsGift] = useState(false);
  const [giftMessage, setGiftMessage] = useState("");
  const [pincode, setPincode] = useState("");
  const [pincodeStatus, setPincodeStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [activeTab, setActiveTab] = useState<"desc" | "care" | "shipping">("desc");

  const addons = getAddonProducts(4).filter((p) => p.id !== product.id);
  const related = getRelatedProducts(product, 4);

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const res = PincodeSchema.safeParse(pincode);
    if (!res.success) {
      setPincodeStatus({ ok: false, msg: "Please enter a valid 6-digit Indian pincode." });
      return;
    }
    const isMetro = /^(11|40|56|60|70|50|41|30)/.test(res.data);
    setPincodeStatus({
      ok: true,
      msg: `Deliverable to ${res.data}! Estimated delivery by ${getEstimatedDeliveryDate(isMetro ? 3 : 5)}. COD available.`,
    });
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(url);
      showToast("Product link copied!");
    } catch {
      showToast("Share link ready");
    }
  };

  const handleAdd = (buyNow = false) => {
    addToCart(product, {
      quantity: 1,
      variant: selectedVariant,
      isGift,
      giftMessage: isGift ? sanitizeText(giftMessage, 400) : undefined,
      silent: buyNow,
    });
    if (buyNow) router.push("/checkout");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 pb-24 md:px-6 md:pb-10">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-5 text-xs text-muted">
        <Link href="/" className="hover:text-emerald-brand">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/category/${product.category}`} className="hover:text-emerald-brand">
          {product.categoryLabel}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      {/* Main Split */}
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div className="space-y-3">
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-line bg-cream">
            <Image
              src={product.images[activeImage] || product.images[0]}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
            {product.discountPercent > 0 && (
              <span className="absolute left-4 top-4 rounded-full bg-emerald-brand px-3 py-1 text-xs font-medium text-ivory">
                Save {product.discountPercent}%
              </span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`relative h-24 w-20 overflow-hidden rounded-xl border-2 transition ${
                    activeImage === i ? "border-emerald-brand" : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt={`${product.name} view ${i + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-2 text-xs text-muted">
            <span className="uppercase tracking-[0.16em]">
              {product.styleTag} · {product.occasionTag}
            </span>
            <span>SKU: {product.sku}</span>
          </div>

          <h1 className="mt-2 font-serif text-3xl leading-tight font-semibold text-emerald-brand md:text-4xl">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="mt-2.5 flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 rounded-full bg-cream px-2.5 py-1 font-medium text-ink">
              <Star className="h-3.5 w-3.5 fill-gold text-gold" />
              {product.rating.toFixed(1)}
            </span>
            <span className="text-muted">({product.reviewCount} verified reviews)</span>
            {product.stock <= 5 && product.stock > 0 && (
              <span className="rounded-full bg-blush-soft px-2.5 py-0.5 font-medium text-rose-700">
                Only {product.stock} left
              </span>
            )}
          </div>

          {/* Price */}
          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-serif text-4xl font-semibold text-emerald-brand">
              {formatINR(product.price)}
            </span>
            {product.mrp > product.price && (
              <>
                <span className="text-base text-muted line-through">{formatINR(product.mrp)}</span>
                <span className="text-xs font-semibold text-gold-dark">
                  Inclusive of {product.gstPercent}% GST
                </span>
              </>
            )}
          </div>

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink">
                Select Option: <span className="text-emerald-brand">{selectedVariant}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariant(v.label)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                      selectedVariant === v.label
                        ? "border-emerald-brand bg-emerald-brand text-ivory"
                        : "border-line bg-white text-ink hover:border-gold"
                    }`}
                  >
                    {v.hex && (
                      <span
                        className="h-3 w-3 rounded-full border border-white/50"
                        style={{ backgroundColor: v.hex }}
                      />
                    )}
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Gift option */}
          <div className="mt-6 rounded-2xl border border-gold/40 bg-cream/60 p-4">
            <label className="flex cursor-pointer items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-emerald-brand">
                <Gift className="h-4 w-4 text-gold-dark" />
                Make it a gift (complimentary keepsake box)
              </span>
              <input
                type="checkbox"
                checked={isGift}
                onChange={(e) => setIsGift(e.target.checked)}
                className="h-4 w-4 accent-[#0F4C3A]"
              />
            </label>
            {isGift && (
              <div className="mt-3">
                <textarea
                  rows={2}
                  maxLength={400}
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Write a personal note (max 400 characters)..."
                  className="w-full rounded-xl border border-line bg-white p-2.5 text-xs focus:border-emerald-brand focus:outline-none"
                />
                <p className="mt-1 text-right text-[10px] text-muted">{giftMessage.length}/400</p>
              </div>
            )}
          </div>

          {/* Primary Actions */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handleAdd(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-emerald-brand py-3.5 text-xs font-semibold tracking-[0.12em] text-ivory uppercase transition hover:bg-emerald-dark"
            >
              <ShoppingBag className="h-4 w-4 text-gold-light" /> Add to Bag
            </button>
            <button
              type="button"
              onClick={() => handleAdd(true)}
              className="rounded-full bg-gold py-3.5 text-xs font-semibold tracking-[0.12em] text-emerald-dark uppercase transition hover:bg-gold-light"
            >
              Buy Now
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-xs font-medium text-ink hover:border-emerald-brand"
            >
              <Heart className={`h-3.5 w-3.5 ${wished ? "fill-rose-500 text-rose-500" : ""}`} />
              {wished ? "Wishlisted" : "Wishlist"}
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-xs font-medium text-ink hover:border-emerald-brand"
            >
              <Share2 className="h-3.5 w-3.5" /> Share
            </button>
            <a
              href={`https://wa.me/919800000000?text=${encodeURIComponent(
                `Hi Eena Meena, I'd like to order ${product.name} (SKU: ${product.sku})`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/50 bg-white px-4 py-2 text-xs font-medium text-[#1b8a44] hover:bg-[#25D366]/10"
            >
              <MessageCircle className="h-3.5 w-3.5" /> Order on WhatsApp
            </a>
          </div>

          {/* Pincode Checker */}
          <div className="mt-6 rounded-2xl border border-line bg-white p-4">
            <p className="mb-2 text-xs font-semibold text-ink">Check Delivery & COD</p>
            <form onSubmit={handlePincodeCheck} className="flex gap-2">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                placeholder="Enter 6-digit pincode"
                className="flex-1 rounded-full border border-line bg-ivory px-4 py-2 text-xs focus:border-emerald-brand focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-cream px-5 py-2 text-xs font-medium text-emerald-brand hover:bg-gold-light/40"
              >
                Check
              </button>
            </form>
            {pincodeStatus && (
              <p
                className={`mt-2 flex items-center gap-1.5 text-xs ${
                  pincodeStatus.ok ? "text-emerald-brand" : "text-rose-600"
                }`}
              >
                {pincodeStatus.ok && <Check className="h-3.5 w-3.5" />}
                {pincodeStatus.msg}
              </p>
            )}
            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3 text-[11px] text-muted">
              <span className="flex items-center gap-1"><Truck className="h-3.5 w-3.5 text-emerald-brand" /> Free ₹499+</span>
              <span className="flex items-center gap-1"><RotateCcw className="h-3.5 w-3.5 text-emerald-brand" /> 15d Return</span>
              <span className="flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5 text-emerald-brand" /> HSN {product.hsnCode}</span>
            </div>
          </div>

          {/* Info Tabs */}
          <div className="mt-6">
            <div className="flex gap-5 border-b border-line">
              {[
                { id: "desc", label: "Description" },
                { id: "care", label: "Materials & Care" },
                { id: "shipping", label: "Shipping & Returns" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as "desc" | "care" | "shipping")}
                  className={`border-b-2 pb-2.5 text-xs font-semibold uppercase tracking-wider transition ${
                    activeTab === tab.id
                      ? "border-emerald-brand text-emerald-brand"
                      : "border-transparent text-muted hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="py-4 text-sm leading-relaxed text-ink/85">
              {activeTab === "desc" && <p>{product.description}</p>}
              {activeTab === "care" && <p>{product.materialsAndCare}</p>}
              {activeTab === "shipping" && (
                <p>
                  Orders dispatch from our Jaipur atelier within 24–48 business hours. Free insured shipping on all orders above ₹499.
                  Unused pieces in original packaging are eligible for easy 15-day return or exchange.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-16 border-t border-line pt-12">
        <h2 className="font-serif text-3xl font-medium text-emerald-brand">Customer Reviews</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {SAMPLE_REVIEWS.map((r) => (
            <div key={r.id} className="rounded-2xl border border-line bg-white p-5">
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-gold" />
                  ))}
                </div>
                <span className="text-[10px] text-muted">{r.date}</span>
              </div>
              <p className="mt-2 font-serif text-lg font-medium text-ink">{r.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{r.comment}</p>
              <p className="mt-3 text-[11px] font-medium text-emerald-brand">
                {r.author} · {r.city} {r.verified && "· Verified Buyer"}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Complete the Look */}
      <section className="mt-16">
        <h2 className="mb-6 font-serif text-3xl font-medium text-emerald-brand">Complete the Look (Under ₹499)</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {addons.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Similar Products */}
      <section className="mt-14">
        <h2 className="mb-6 font-serif text-3xl font-medium text-emerald-brand">You May Also Adore</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Mobile Sticky Add to Bag */}
      <div className="fixed inset-x-0 bottom-[56px] z-30 flex items-center justify-between gap-3 border-t border-line bg-ivory/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
        <div>
          <p className="text-xs text-muted line-clamp-1">{product.name}</p>
          <p className="text-sm font-semibold text-emerald-brand">{formatINR(product.price)}</p>
        </div>
        <button
          type="button"
          onClick={() => handleAdd(false)}
          className="rounded-full bg-emerald-brand px-6 py-2.5 text-xs font-semibold tracking-wider text-ivory uppercase"
        >
          Add to Bag
        </button>
      </div>
    </div>
  );
}
