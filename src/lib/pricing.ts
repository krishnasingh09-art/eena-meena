import { z } from "zod";
import { PRODUCTS } from "@/lib/data/products";
import type { Coupon } from "@/lib/types";

export const FREE_SHIPPING_THRESHOLD = 499;
export const FREE_GIFT_THRESHOLD = 1499;
export const FLAT_SHIPPING_FEE = 59;
export const COD_FEE = 49;
export const COMBO_PRICE = 1199;
export const COMBO_QTY = 3;

export const DEMO_COUPONS: Coupon[] = [
  {
    code: "WELCOME10",
    type: "percent",
    value: 10,
    minOrder: 0,
    maxDiscount: 500,
    description: "10% off your first order (up to ₹500)",
    perUserLimit: 1,
    totalLimit: 1000,
    usedCount: 248,
    expiresAt: "2027-12-31",
    active: true,
  },
  {
    code: "EENA100",
    type: "flat",
    value: 100,
    minOrder: 999,
    description: "Flat ₹100 off on orders above ₹999",
    perUserLimit: 2,
    totalLimit: 500,
    usedCount: 112,
    expiresAt: "2027-12-31",
    active: true,
  },
];

export const PricingLineSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1).max(10),
});

export interface OrderPricingBreakdown {
  subtotal: number;
  comboDiscount: number;
  couponDiscount: number;
  appliedCoupon?: string;
  couponError?: string;
  shipping: number;
  codFee: number;
  gstIncluded: number;
  total: number;
  freeShippingUnlocked: boolean;
  amountToFreeShipping: number;
  freeGiftUnlocked: boolean;
  amountToFreeGift: number;
}

/**
 * Authoritative server-safe pricing calculator.
 * Re-looks up every product price from the catalogue (never trusts client prices)
 * and enforces positive integer quantity limits (1-10).
 */
export function calculateOrderTotals(
  items: { productId: string; quantity: number }[],
  options?: { couponCode?: string; isCOD?: boolean }
): OrderPricingBreakdown {
  let subtotal = 0;
  let eligibleComboPrices: number[] = [];

  for (const rawItem of items) {
    const parsed = PricingLineSchema.safeParse(rawItem);
    if (!parsed.success) continue;

    const product = PRODUCTS.find((p) => p.id === parsed.data.productId);
    if (!product) continue;

    subtotal += product.price * parsed.data.quantity;

    if (product.comboEligible) {
      for (let i = 0; i < parsed.data.quantity; i++) {
        eligibleComboPrices.push(product.price);
      }
    }
  }

  // Automatic "Buy 3 @ ₹1,199" combo offer on eligible items
  let comboDiscount = 0;
  if (eligibleComboPrices.length >= COMBO_QTY) {
    eligibleComboPrices = eligibleComboPrices.sort((a, b) => a - b);
    const sets = Math.floor(eligibleComboPrices.length / COMBO_QTY);
    const setSum = eligibleComboPrices
      .slice(0, sets * COMBO_QTY)
      .reduce((acc, p) => acc + p, 0);
    const targetSum = sets * COMBO_PRICE;
    if (setSum > targetSum) {
      comboDiscount = setSum - targetSum;
    }
  }

  const afterCombo = Math.max(0, subtotal - comboDiscount);

  let couponDiscount = 0;
  let appliedCoupon: string | undefined;
  let couponError: string | undefined;

  if (options?.couponCode && options.couponCode.trim().length > 0) {
    const normalized = options.couponCode.trim().toUpperCase();
    const coupon = DEMO_COUPONS.find((c) => c.code === normalized && c.active);
    if (!coupon) {
      couponError = "Invalid or expired coupon code.";
    } else if (afterCombo < coupon.minOrder) {
      couponError = `Add ₹${coupon.minOrder - afterCombo} more to unlock ${coupon.code}.`;
    } else {
      const rawDiscount =
        coupon.type === "percent"
          ? Math.round((afterCombo * coupon.value) / 100)
          : coupon.value;
      couponDiscount = coupon.maxDiscount
        ? Math.min(rawDiscount, coupon.maxDiscount)
        : rawDiscount;
      appliedCoupon = coupon.code;
    }
  }

  const discountedSubtotal = Math.max(0, afterCombo - couponDiscount);
  const freeShippingUnlocked = discountedSubtotal >= FREE_SHIPPING_THRESHOLD || discountedSubtotal === 0;
  const shipping = freeShippingUnlocked ? 0 : FLAT_SHIPPING_FEE;
  const codFee = options?.isCOD && discountedSubtotal > 0 ? COD_FEE : 0;
  const total = discountedSubtotal + shipping + codFee;

  // 3% GST included on jewellery
  const gstIncluded = Math.round((discountedSubtotal * 3) / 103);

  return {
    subtotal,
    comboDiscount,
    couponDiscount,
    appliedCoupon,
    couponError,
    shipping,
    codFee,
    gstIncluded,
    total,
    freeShippingUnlocked,
    amountToFreeShipping: Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal),
    freeGiftUnlocked: discountedSubtotal >= FREE_GIFT_THRESHOLD,
    amountToFreeGift: Math.max(0, FREE_GIFT_THRESHOLD - discountedSubtotal),
  };
}
