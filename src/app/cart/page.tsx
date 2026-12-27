"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Gift, Heart, Minus, Plus, ShoppingBag, Tag, Trash2, Truck } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { getAddonProducts } from "@/lib/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { formatINR } from "@/lib/utils";

export default function CartPage() {
  const {
    cart,
    pricing,
    couponCode,
    updateCartQty,
    removeFromCart,
    toggleWishlist,
    applyCoupon,
    removeCoupon,
  } = useStore();
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const addons = getAddonProducts(4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <h1 className="font-serif text-4xl font-medium text-emerald-brand">Shopping Bag</h1>

      {cart.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-line bg-white px-6 py-16 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-gold" />
          <h2 className="mt-3 font-serif text-3xl text-ink">Your bag is waiting to sparkle</h2>
          <p className="mt-1 text-sm text-muted">
            Add handcrafted pieces to unlock free shipping above ₹499 and a complimentary gift above ₹1,499.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex rounded-full bg-emerald-brand px-7 py-3 text-xs font-semibold tracking-wider text-ivory uppercase"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {/* Unlocked status banner */}
            <div className="flex flex-wrap gap-3 rounded-2xl border border-gold/40 bg-cream/80 p-4 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-brand">
                <Truck className="h-4 w-4" />
                {pricing.freeShippingUnlocked
                  ? "Free Shipping unlocked!"
                  : `Add ${formatINR(pricing.amountToFreeShipping)} more for free shipping`}
              </span>
              <span className="text-muted">·</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-gold-dark">
                <Gift className="h-4 w-4" />
                {pricing.freeGiftUnlocked
                  ? "Free gift pouch unlocked!"
                  : `Add ${formatINR(pricing.amountToFreeGift)} more for a free gift`}
              </span>
            </div>

            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.variant ?? "default"}`}
                className="flex gap-4 rounded-2xl border border-line bg-white p-4"
              >
                <Link
                  href={`/product/${item.slug}`}
                  className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-cream"
                >
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        href={`/product/${item.slug}`}
                        className="font-serif text-xl font-medium text-ink hover:text-emerald-brand"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-muted">
                        SKU: {item.sku} {item.variant ? `· ${item.variant}` : ""}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.variant)}
                      className="text-muted hover:text-rose-600"
                      aria-label="Remove"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {item.isGift && (
                    <span className="mt-1.5 inline-flex w-fit items-center gap-1 rounded-full bg-blush-soft px-2.5 py-0.5 text-[11px] font-medium text-emerald-brand">
                      <Gift className="h-3 w-3" /> Gift wrapped
                      {item.giftMessage ? ` — "${item.giftMessage}"` : ""}
                    </span>
                  )}

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                    <div className="flex items-center rounded-full border border-line bg-ivory">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.productId, item.variant, item.quantity - 1)}
                        className="p-2 hover:text-emerald-brand"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.productId, item.variant, item.quantity + 1)}
                        className="p-2 hover:text-emerald-brand"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          toggleWishlist(item.productId);
                          removeFromCart(item.productId, item.variant);
                        }}
                        className="inline-flex items-center gap-1 text-xs text-muted hover:text-emerald-brand"
                      >
                        <Heart className="h-3.5 w-3.5" /> Save for later
                      </button>
                      <span className="text-base font-semibold text-emerald-brand">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Sidebar */}
          <aside className="h-fit rounded-2xl border border-line bg-white p-6">
            <h2 className="font-serif text-2xl font-medium text-emerald-brand">Order Summary</h2>

            <div className="mt-4">
              {couponCode ? (
                <div className="flex items-center justify-between rounded-xl bg-cream px-3 py-2 text-xs">
                  <span className="flex items-center gap-1.5 font-medium text-emerald-brand">
                    <Tag className="h-3.5 w-3.5 text-gold-dark" /> {couponCode} applied
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      removeCoupon();
                      setMsg(null);
                    }}
                    className="font-medium text-rose-600"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const r = applyCoupon(input);
                    setMsg({ ok: r.ok, text: r.message });
                    if (r.ok) setInput("");
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="WELCOME10 or EENA100"
                    className="flex-1 rounded-full border border-line bg-ivory px-3.5 py-2 text-xs focus:border-emerald-brand focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-cream px-4 py-2 text-xs font-medium text-emerald-brand hover:bg-gold-light/40"
                  >
                    Apply
                  </button>
                </form>
              )}
              {msg && (
                <p className={`mt-1.5 text-[11px] ${msg.ok ? "text-emerald-brand" : "text-rose-600"}`}>
                  {msg.text}
                </p>
              )}
            </div>

            <div className="mt-5 space-y-2 border-t border-line pt-4 text-sm text-muted">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-ink">{formatINR(pricing.subtotal)}</span>
              </div>
              {pricing.comboDiscount > 0 && (
                <div className="flex justify-between text-emerald-brand">
                  <span>Combo (Buy 3 @ ₹1,199)</span>
                  <span>-{formatINR(pricing.comboDiscount)}</span>
                </div>
              )}
              {pricing.couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-brand">
                  <span>Coupon ({couponCode})</span>
                  <span>-{formatINR(pricing.couponDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{pricing.shipping === 0 ? "FREE" : formatINR(pricing.shipping)}</span>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-base font-semibold text-ink">
                <span>Total</span>
                <span className="text-emerald-brand">{formatINR(pricing.total)}</span>
              </div>
              <p className="text-[11px] text-muted">
                Includes approx. {formatINR(pricing.gstIncluded)} GST (calculated server-side at checkout).
              </p>
            </div>

            <Link
              href="/checkout"
              className="mt-6 flex w-full items-center justify-center rounded-full bg-emerald-brand py-3 text-xs font-semibold tracking-wider text-ivory uppercase transition hover:bg-emerald-dark"
            >
              Proceed to Checkout
            </Link>
          </aside>
        </div>
      )}

      {/* Last minute add-ons */}
      <section className="mt-16 border-t border-line pt-12">
        <h2 className="mb-6 font-serif text-3xl font-medium text-emerald-brand">
          Last-Minute Treats (Under ₹499)
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {addons.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
