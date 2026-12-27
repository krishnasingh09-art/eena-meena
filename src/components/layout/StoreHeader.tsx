"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  Heart,
  Home,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { getProductBySku, searchProducts } from "@/lib/data/products";
import { formatINR } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Necklaces", href: "/category/necklaces" },
  { label: "Earrings", href: "/category/earrings" },
  { label: "Bangles", href: "/category/bangles" },
  { label: "Accessories", href: "/category/accessories" },
  { label: "Bags", href: "/category/bags" },
  { label: "Perfumes", href: "/category/perfumes" },
  { label: "92.5 Silver", href: "/category/silver-925" },
  { label: "Wedding Store", href: "/category/wedding" },
  { label: "Occasions", href: "/shop?occasion=Festive" },
];

export function StoreHeader() {
  const router = useRouter();
  const { cart, wishlist, openCart } = useStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const suggestions = useMemo(() => {
    if (query.trim().length < 2) return [];
    return searchProducts(query).slice(0, 5);
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim();
    if (!cleaned) return;
    const exactSku = getProductBySku(cleaned);
    setSearchOpen(false);
    if (exactSku) {
      router.push(`/product/${exactSku.slug}`);
      return;
    }
    router.push(`/search?q=${encodeURIComponent(cleaned)}`);
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-emerald-brand px-3 py-2 text-center text-[10px] font-medium tracking-[0.12em] text-ivory uppercase sm:text-[11px] sm:tracking-[0.14em]">
        <span className="sm:hidden">
          Free shipping ₹499+ · Code <span className="text-gold-light">WELCOME10</span>
        </span>
        <span className="hidden sm:inline">
          Free shipping above ₹499 &nbsp;·&nbsp; Buy 3 @ ₹1,199 on select edits &nbsp;·&nbsp; Use code{" "}
          <span className="text-gold-light">WELCOME10</span>
        </span>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-line/80 bg-ivory/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-4 sm:py-3 md:px-6">
          {/* Mobile menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="rounded-full p-2 text-emerald-brand hover:bg-cream"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          {/* Brand Wordmark */}
          <Link href="/" className="group flex items-center gap-2">
            <Sparkles className="hidden h-4 w-4 text-gold sm:block" />
            <div className="text-center leading-none lg:text-left">
              <span className="font-serif text-2xl font-semibold tracking-[0.06em] text-emerald-brand sm:text-3xl">
                Eena Meena
              </span>
              <span className="block text-[9px] font-medium tracking-[0.26em] text-gold-dark uppercase">
                Fine Fashion Jewellery
              </span>
            </div>
          </Link>

          {/* Desktop Search Bar */}
          <div className="relative hidden max-w-md flex-1 lg:block">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setTimeout(() => setSearchOpen(false), 180)}
                placeholder="Search Kundan, jhumkas, or exact SKU (EM-NCK-101)..."
                aria-label="Search products"
                className="w-full rounded-full border border-line bg-white py-2 pl-10 pr-4 text-xs text-ink placeholder:text-muted/80 focus:border-emerald-brand focus:outline-none"
              />
            </form>

            {searchOpen && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-line bg-white shadow-xl">
                <ul className="divide-y divide-line/60">
                  {suggestions.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={`/product/${item.slug}`}
                        className="flex items-center gap-3 px-4 py-2.5 transition hover:bg-cream/60"
                      >
                        <div className="relative h-11 w-9 overflow-hidden rounded bg-cream">
                          <Image src={item.images[0]} alt={item.name} fill className="object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-medium text-ink">{item.name}</p>
                          <p className="text-[10px] text-muted">{item.sku} · {item.categoryLabel}</p>
                        </div>
                        <span className="text-xs font-semibold text-emerald-brand">
                          {formatINR(item.price)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
                    setSearchOpen(false);
                  }}
                  className="block w-full bg-cream px-4 py-2 text-center text-xs font-medium text-emerald-brand hover:bg-gold-light/30"
                >
                  View all results for &ldquo;{query}&rdquo;
                </button>
              </div>
            )}
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/search"
              aria-label="Search"
              className="rounded-full p-2 text-ink transition hover:bg-cream hover:text-emerald-brand lg:hidden"
            >
              <Search className="h-5 w-5" />
            </Link>
            <Link
              href="/account?tab=wishlist"
              aria-label="Wishlist"
              className="relative rounded-full p-2 text-ink transition hover:bg-cream hover:text-emerald-brand"
            >
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-semibold text-emerald-dark">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              href="/account"
              aria-label="Account"
              className="rounded-full p-2 text-ink transition hover:bg-cream hover:text-emerald-brand"
            >
              <User className="h-5 w-5" />
            </Link>
            <button
              type="button"
              onClick={openCart}
              aria-label="Open shopping bag"
              className="relative rounded-full p-2 text-emerald-brand transition hover:bg-cream"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-brand text-[10px] font-semibold text-ivory">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Inline Search Bar */}
        <div className="px-3 pb-2.5 lg:hidden">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Kundan, jhumkas, or SKU..."
              aria-label="Search products"
              className="w-full rounded-full border border-line bg-white py-2 pl-10 pr-4 text-xs text-ink placeholder:text-muted/80 focus:border-emerald-brand focus:outline-none"
            />
          </form>
        </div>

        {/* Desktop Mega Menu */}
        <nav
          aria-label="Primary categories"
          className="hidden border-t border-line/60 bg-ivory/90 lg:block"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-7 px-6 py-2.5">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-medium tracking-[0.06em] text-ink/90 uppercase transition hover:text-emerald-brand"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/admin"
              className="rounded-full border border-gold/50 px-3 py-0.5 text-[10px] font-semibold tracking-wider text-gold-dark uppercase transition hover:bg-gold hover:text-emerald-dark"
            >
              Admin
            </Link>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[85] lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
            className="fixed inset-0 bg-ink/45 backdrop-blur-[2px]"
          />
          <aside className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-ivory p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
              <span className="font-serif text-2xl font-semibold text-emerald-brand">
                Eena Meena
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-full p-1.5 hover:bg-cream"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-1 overflow-y-auto">
              <Link
                href="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-emerald-brand hover:bg-cream"
              >
                Shop All Jewellery
              </Link>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm text-ink hover:bg-cream"
                >
                  {link.label}
                </Link>
              ))}
              <div className="my-3 gold-divider" />
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-xl px-3 py-2 text-sm text-muted hover:bg-cream"
              >
                Our Story
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-xl px-3 py-2 text-sm text-muted hover:bg-cream"
              >
                Contact & WhatsApp
              </Link>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 block rounded-xl bg-emerald-brand px-3 py-2.5 text-center text-xs font-medium tracking-wider text-ivory uppercase"
              >
                Admin Panel
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Mobile Sticky Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="safe-pb fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-line bg-ivory/95 px-2 pt-1.5 backdrop-blur-md lg:hidden"
      >
        <Link href="/" className="flex flex-col items-center gap-0.5 py-1 text-[10px] font-medium text-ink">
          <Home className="h-4 w-4 text-emerald-brand" />
          Home
        </Link>
        <Link href="/shop" className="flex flex-col items-center gap-0.5 py-1 text-[10px] font-medium text-ink">
          <Sparkles className="h-4 w-4 text-emerald-brand" />
          Shop
        </Link>
        <Link href="/account?tab=wishlist" className="flex flex-col items-center gap-0.5 py-1 text-[10px] font-medium text-ink">
          <Heart className="h-4 w-4 text-emerald-brand" />
          Wishlist
        </Link>
        <Link href="/account" className="flex flex-col items-center gap-0.5 py-1 text-[10px] font-medium text-ink">
          <User className="h-4 w-4 text-emerald-brand" />
          Account
        </Link>
        <button
          type="button"
          onClick={openCart}
          className="relative flex flex-col items-center gap-0.5 py-1 text-[10px] font-medium text-ink"
        >
          <ShoppingBag className="h-4 w-4 text-emerald-brand" />
          {cartCount > 0 && (
            <span className="absolute right-4 top-0 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gold text-[9px] font-bold text-emerald-dark">
              {cartCount}
            </span>
          )}
          Bag
        </button>
      </nav>
    </>
  );
}
