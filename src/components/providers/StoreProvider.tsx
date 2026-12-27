"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { AdminRole, Address, CartItem, Product } from "@/lib/types";
import { calculateOrderTotals, type OrderPricingBreakdown } from "@/lib/pricing";

interface CustomerSession {
  phone: string;
  name: string;
  email?: string;
}

interface AdminSession {
  email: string;
  name: string;
  role: AdminRole;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  couponCode: string;
  isCartOpen: boolean;
  pricing: OrderPricingBreakdown;
  customer: CustomerSession | null;
  addresses: Address[];
  adminSession: AdminSession | null;
  toast: string | null;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (
    product: Product,
    options?: { quantity?: number; variant?: string; isGift?: boolean; giftMessage?: string; silent?: boolean }
  ) => void;
  updateCartQty: (productId: string, variant: string | undefined, quantity: number) => void;
  removeFromCart: (productId: string, variant?: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  loginCustomer: (phone: string, name?: string) => void;
  logoutCustomer: () => void;
  addAddress: (addr: Omit<Address, "id">) => void;
  removeAddress: (id: string) => void;
  loginAdmin: (email: string, role: AdminRole) => void;
  logoutAdmin: () => void;
  showToast: (message: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = "em_cart_v1";
const WISH_KEY = "em_wish_v1";
const CUST_KEY = "em_cust_v1";
const ADDR_KEY = "em_addr_v1";
const ADMIN_KEY = "em_admin_v1";

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: "addr-1",
    name: "Ananya Sharma",
    phone: "9829011223",
    pincode: "302021",
    city: "Jaipur",
    state: "Rajasthan",
    addressLine: "B-14, Vaishali Nagar, Near Amrapali Circle",
    landmark: "Opposite Park",
    isDefault: true,
  },
];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(["em-01", "em-04"]);
  const [couponCode, setCouponCode] = useState<string>("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customer, setCustomer] = useState<CustomerSession | null>(null);
  const [addresses, setAddresses] = useState<Address[]>(DEFAULT_ADDRESSES);
  const [adminSession, setAdminSession] = useState<AdminSession | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));
      const savedWish = localStorage.getItem(WISH_KEY);
      if (savedWish) setWishlist(JSON.parse(savedWish));
      const savedCust = localStorage.getItem(CUST_KEY);
      if (savedCust) setCustomer(JSON.parse(savedCust));
      const savedAddr = localStorage.getItem(ADDR_KEY);
      if (savedAddr) setAddresses(JSON.parse(savedAddr));
      const savedAdmin = localStorage.getItem(ADMIN_KEY);
      if (savedAdmin) setAdminSession(JSON.parse(savedAdmin));
    } catch {
      // ignore corrupted local storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (customer) localStorage.setItem(CUST_KEY, JSON.stringify(customer));
      else localStorage.removeItem(CUST_KEY);
    } catch {
      // ignore
    }
  }, [customer, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(ADDR_KEY, JSON.stringify(addresses));
    } catch {
      // ignore
    }
  }, [addresses, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (adminSession) localStorage.setItem(ADMIN_KEY, JSON.stringify(adminSession));
      else localStorage.removeItem(ADMIN_KEY);
    } catch {
      // ignore
    }
  }, [adminSession, hydrated]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2800);
  }, []);

  const pricing = useMemo(
    () =>
      calculateOrderTotals(
        cart.map((c) => ({ productId: c.productId, quantity: c.quantity })),
        { couponCode }
      ),
    [cart, couponCode]
  );

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addToCart = useCallback(
    (
      product: Product,
      options?: { quantity?: number; variant?: string; isGift?: boolean; giftMessage?: string; silent?: boolean }
    ) => {
      const qtyToAdd = Math.max(1, Math.min(10, Math.floor(options?.quantity ?? 1)));
      setCart((prev) => {
        const idx = prev.findIndex(
          (i) => i.productId === product.id && i.variant === options?.variant
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = {
            ...next[idx],
            quantity: Math.min(10, next[idx].quantity + qtyToAdd),
            isGift: options?.isGift ?? next[idx].isGift,
            giftMessage: options?.giftMessage ?? next[idx].giftMessage,
          };
          return next;
        }
        return [
          ...prev,
          {
            productId: product.id,
            slug: product.slug,
            sku: product.sku,
            name: product.name,
            image: product.images[0],
            price: product.price,
            mrp: product.mrp,
            quantity: qtyToAdd,
            variant: options?.variant,
            isGift: options?.isGift,
            giftMessage: options?.giftMessage,
          },
        ];
      });
      if (!options?.silent) {
        setIsCartOpen(true);
        showToast(`Added "${product.name}" to bag`);
      }
    },
    [showToast]
  );

  const updateCartQty = useCallback((productId: string, variant: string | undefined, quantity: number) => {
    const safeQty = Math.max(1, Math.min(10, Math.floor(quantity)));
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variant === variant
          ? { ...item, quantity: safeQty }
          : item
      )
    );
  }, []);

  const removeFromCart = useCallback((productId: string, variant?: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variant === variant))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setCouponCode("");
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        showToast(exists ? "Removed from wishlist" : "Saved to wishlist");
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const applyCoupon = useCallback(
    (code: string) => {
      const normalized = code.trim().toUpperCase();
      const test = calculateOrderTotals(
        cart.map((c) => ({ productId: c.productId, quantity: c.quantity })),
        { couponCode: normalized }
      );
      if (test.couponError) {
        return { ok: false, message: test.couponError };
      }
      setCouponCode(normalized);
      showToast(`Coupon ${normalized} applied!`);
      return { ok: true, message: `Saved ₹${test.couponDiscount} with ${normalized}` };
    },
    [cart, showToast]
  );

  const removeCoupon = useCallback(() => {
    setCouponCode("");
    showToast("Coupon removed");
  }, [showToast]);

  const loginCustomer = useCallback(
    (phone: string, name = "Valued Patron") => {
      setCustomer({ phone, name });
      showToast("Signed in successfully");
    },
    [showToast]
  );

  const logoutCustomer = useCallback(() => {
    setCustomer(null);
    showToast("Signed out");
  }, [showToast]);

  const addAddress = useCallback((addr: Omit<Address, "id">) => {
    setAddresses((prev) => {
      const next: Address[] = addr.isDefault
        ? prev.map((a) => ({ ...a, isDefault: false }))
        : [...prev];
      return [...next, { ...addr, id: `addr-${Date.now()}` }];
    });
  }, []);

  const removeAddress = useCallback((id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const loginAdmin = useCallback((email: string, role: AdminRole) => {
    const names: Record<AdminRole, string> = {
      admin: "Founder Admin",
      catalog_manager: "Catalog Manager",
      store_staff: "Store Staff (Delhi)",
    };
    setAdminSession({ email, name: names[role], role });
  }, []);

  const logoutAdmin = useCallback(() => {
    setAdminSession(null);
  }, []);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        couponCode,
        isCartOpen,
        pricing,
        customer,
        addresses,
        adminSession,
        toast,
        openCart,
        closeCart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        applyCoupon,
        removeCoupon,
        loginCustomer,
        logoutCustomer,
        addAddress,
        removeAddress,
        loginAdmin,
        logoutAdmin,
        showToast,
      }}
    >
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-[100] -translate-x-1/2 rounded-full bg-emerald-brand px-5 py-2.5 text-sm font-medium text-ivory shadow-lg ring-1 ring-gold/40 md:bottom-6 animate-fade-up"
        >
          {toast}
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
