"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Gift, Heart, Minus, Plus, ShoppingBag, Tag, Trash2, Truck, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { FREE_GIFT_THRESHOLD, FREE_SHIPPING_THRESHOLD } from "@/lib/pricing";
import { formatINR } from "@/lib/utils";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    pricing,
    couponCode,
    updateCartQty,
    removeFromCart,
    toggleWishlist,
    applyCoupon,
    removeCoupon,
  } = useStore();
  const [couponInput, setCouponInput] = useState("");
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);

  if (!isCartOpen) return null;

  const shipProgress = Math.min(100, Math.round(((FREE_SHIPPING_THRESHOLD - pricing.amountToFreeShipping) / FREE_SHIPPING_THRESHOLD) * 100));
  const giftProgress = Math.min(100, Math.round(((FREE_GIFT_THRESHOLD - pricing.amountToFreeGift) / FREE_GIFT_THRESHOLD) * 100));

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    setCouponMsg({ ok: res.ok, text: res.message });
    if (res.ok) setCouponInput("");
  };

  return (
    <div className="fixed inset-0 z-[90] flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      <button
        type="button"
        onClick={closeCart}
        aria-label="Close shopping bag"
        className="fixed inset-0 bg-ink/45 backdrop-blur-[2px] transition-opacity"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-emerald-brand" />
            <h2 className="font-serif text-2xl font-medium text-emerald-brand">
              Your Bag ({cart.reduce((sum, i) => sum + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag drawer"
            className="rounded-full p-1.5 text-muted transition hover:bg-cream hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Progress bars */}
        {cart.length > 0 && (
          <div className="space-y-2.5 border-b border-line bg-cream/70 px-5 py-3 text-xs">
            <div>
              <div className="mb-1 flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-medium text-emerald-brand">
                  <Truck className="h-3.5 w-3.5" />
                  {pricing.freeShippingUnlocked
                    ? "Free shipping unlocked!"
                    : `Add ${formatINR(pricing.amountToFreeShipping)} more for free shipping`}
                </span>
                <span className="text-muted">{shipProgress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-emerald-brand transition-all duration-500"
                  style={{ width: `${shipProgress}%` }}
                />
              </div>
            </div>
            <div>
              <div className="mb-1 flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-medium text-gold-dark">
                  <Gift className="h-3.5 w-3.5" />
                  {pricing.freeGiftUnlocked
                    ? "Complimentary pearl potli pouch unlocked!"
                    : `Add ${formatINR(pricing.amountToFreeGift)} more for a free gift`}
                </span>
                <span className="text-muted">{giftProgress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-gold transition-all duration-500"
                  style={{ width: `${giftProgress}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-cream text-gold">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="font-serif text-2xl text-ink">Your bag is empty</h3>
              <p className="mt-1 max-w-xs text-sm text-muted">
                Explore handcrafted Kundan, Temple & 92.5 Silver pieces curated for every celebration.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="mt-6 rounded-full bg-emerald-brand px-6 py-2.5 text-sm font-medium text-ivory transition hover:bg-emerald-dark"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map((item) => (
                <li
                  key={`${item.productId}-${item.variant ?? "default"}`}
                  className="flex gap-3.5 rounded-xl border border-line/80 bg-white p-3"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={closeCart}
                    className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-cream"
                  >
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="line-clamp-2 font-serif text-base leading-snug font-medium text-ink hover:text-emerald-brand"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.variant)}
                        aria-label="Remove item"
                        className="text-muted transition hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-[11px] text-muted">
                      SKU: {item.sku}
                      {item.variant ? ` · ${item.variant}` : ""}
                    </p>
                    {item.isGift && (
                      <span className="mt-1 inline-flex w-fit items-center gap-1 rounded-full bg-blush-soft px-2 py-0.5 text-[10px] font-medium text-emerald-brand">
                        <Gift className="h-3 w-3" /> Gift wrapped
                      </span>
                    )}
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-full border border-line bg-ivory">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.productId, item.variant, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 text-ink hover:text-emerald-brand"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.productId, item.variant, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 text-ink hover:text-emerald-brand"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-emerald-brand">
                          {formatINR(item.price * item.quantity)}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            toggleWishlist(item.productId);
                            removeFromCart(item.productId, item.variant);
                          }}
                          className="inline-flex items-center gap-1 text-[10px] text-muted hover:text-emerald-brand"
                        >
                          <Heart className="h-2.5 w-2.5" /> Move to wishlist
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-line bg-white px-5 py-4">
            {/* Coupon */}
            {couponCode ? (
              <div className="mb-3 flex items-center justify-between rounded-lg bg-cream px-3 py-2 text-xs">
                <span className="flex items-center gap-1.5 font-medium text-emerald-brand">
                  <Tag className="h-3.5 w-3.5 text-gold-dark" />
                  {couponCode} applied (-{formatINR(pricing.couponDiscount)})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    removeCoupon();
                    setCouponMsg(null);
                  }}
                  className="font-medium text-rose-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="mb-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon (WELCOME10 / EENA100)"
                    className="flex-1 rounded-full border border-line bg-ivory px-3.5 py-1.5 text-xs focus:border-emerald-brand focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-cream px-4 py-1.5 text-xs font-medium text-emerald-brand transition hover:bg-gold-light/40"
                  >
                    Apply
                  </button>
                </div>
                {couponMsg && (
                  <p className={`mt-1 text-[11px] ${couponMsg.ok ? "text-emerald-brand" : "text-rose-600"}`}>
                    {couponMsg.text}
                  </p>
                )}
              </form>
            )}

            <div className="space-y-1.5 text-xs text-muted">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-ink">{formatINR(pricing.subtotal)}</span>
              </div>
              {pricing.comboDiscount > 0 && (
                <div className="flex justify-between text-emerald-brand">
                  <span>Combo offer (Buy 3 @ ₹1,199)</span>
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
              <div className="flex justify-between border-t border-line pt-2 text-sm font-semibold text-ink">
                <span>Total (incl. GST)</span>
                <span className="text-emerald-brand">{formatINR(pricing.total)}</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={closeCart}
                className="flex items-center justify-center rounded-full border border-emerald-brand py-2.5 text-xs font-medium text-emerald-brand transition hover:bg-cream"
              >
                View Bag
              </Link>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="flex items-center justify-center rounded-full bg-emerald-brand py-2.5 text-xs font-medium text-ivory transition hover:bg-emerald-dark"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
