"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, OCCASIONS, STYLES, getProducts } from "@/lib/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import type { ProductFilterOptions } from "@/lib/data/products";

interface ShopCatalogClientProps {
  title: string;
  subtitle?: string;
  initialCategory?: string;
  initialStyle?: string;
  initialOccasion?: string;
  initialMaxPrice?: number;
  initialSort?: ProductFilterOptions["sort"];
  initialQuery?: string;
}

export function ShopCatalogClient({
  title,
  subtitle,
  initialCategory = "all",
  initialStyle = "",
  initialOccasion = "",
  initialMaxPrice = 0,
  initialSort = "popular",
  initialQuery = "",
}: ShopCatalogClientProps) {
  const [category, setCategory] = useState(initialCategory);
  const [style, setStyle] = useState(initialStyle);
  const [occasion, setOccasion] = useState(initialOccasion);
  const [maxPrice, setMaxPrice] = useState(initialMaxPrice);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<ProductFilterOptions["sort"]>(initialSort);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const products = useMemo(
    () =>
      getProducts({
        category,
        style: style || undefined,
        occasion: occasion || undefined,
        maxPrice: maxPrice > 0 ? maxPrice : undefined,
        minRating: minRating > 0 ? minRating : undefined,
        inStockOnly,
        sort,
        q: initialQuery || undefined,
      }),
    [category, style, occasion, maxPrice, minRating, inStockOnly, sort, initialQuery]
  );

  const clearAll = () => {
    setCategory(initialCategory === "all" ? "all" : initialCategory);
    setStyle("");
    setOccasion("");
    setMaxPrice(0);
    setMinRating(0);
    setInStockOnly(false);
  };

  const FilterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-xl font-medium text-emerald-brand">Filters</h2>
        <button
          type="button"
          onClick={clearAll}
          className="text-[11px] font-medium text-muted underline-offset-2 hover:text-emerald-brand hover:underline"
        >
          Reset
        </button>
      </div>

      {/* Categories */}
      <div>
        <p className="mb-2 text-[11px] font-semibold tracking-wider text-ink uppercase">Category</p>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`block w-full rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
              category === "all" ? "bg-emerald-brand text-ivory" : "text-ink hover:bg-cream"
            }`}
          >
            All Jewellery
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setCategory(c.slug)}
              className={`block w-full rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
                category === c.slug ? "bg-emerald-brand text-ivory" : "text-ink hover:bg-cream"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Style */}
      <div>
        <p className="mb-2 text-[11px] font-semibold tracking-wider text-ink uppercase">Style</p>
        <div className="flex flex-wrap gap-1.5">
          {STYLES.map((s) => (
            <button
              key={s.tag}
              type="button"
              onClick={() => setStyle(style === s.tag ? "" : s.tag)}
              className={`rounded-full border px-3 py-1 text-[11px] transition ${
                style === s.tag
                  ? "border-emerald-brand bg-emerald-brand text-ivory"
                  : "border-line bg-white text-ink hover:border-gold"
              }`}
            >
              {s.tag}
            </button>
          ))}
        </div>
      </div>

      {/* Occasion */}
      <div>
        <p className="mb-2 text-[11px] font-semibold tracking-wider text-ink uppercase">Occasion</p>
        <div className="flex flex-wrap gap-1.5">
          {OCCASIONS.map((o) => (
            <button
              key={o.tag}
              type="button"
              onClick={() => setOccasion(occasion === o.tag ? "" : o.tag)}
              className={`rounded-full border px-3 py-1 text-[11px] transition ${
                occasion === o.tag
                  ? "border-emerald-brand bg-emerald-brand text-ivory"
                  : "border-line bg-white text-ink hover:border-gold"
              }`}
            >
              {o.tag}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <p className="mb-2 text-[11px] font-semibold tracking-wider text-ink uppercase">
          Max Price {maxPrice > 0 ? `(₹${maxPrice})` : "(Any)"}
        </p>
        <input
          type="range"
          min={0}
          max={4500}
          step={250}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#0F4C3A]"
        />
      </div>

      {/* Rating & Stock */}
      <div className="space-y-2 border-t border-line pt-4">
        <label className="flex cursor-pointer items-center gap-2 text-xs text-ink">
          <input
            type="checkbox"
            checked={minRating >= 4.7}
            onChange={(e) => setMinRating(e.target.checked ? 4.7 : 0)}
            className="accent-[#0F4C3A]"
          />
          Rated 4.7★ & above
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-xs text-ink">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="accent-[#0F4C3A]"
          />
          In stock only
        </label>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      {/* Header */}
      <div className="mb-6 border-b border-line pb-5">
        <h1 className="font-serif text-4xl font-medium text-emerald-brand md:text-5xl">
          {title}
        </h1>
        {subtitle && <p className="mt-2 max-w-2xl text-sm text-muted">{subtitle}</p>}

        {/* Quick Budget Chips & Sort */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-brand bg-white px-3.5 py-1.5 text-xs font-medium text-emerald-brand lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
            </button>
            {[
              { label: "Under ₹499", val: 499 },
              { label: "Under ₹999", val: 999 },
              { label: "Under ₹1,499", val: 1499 },
            ].map((chip) => (
              <button
                key={chip.val}
                type="button"
                onClick={() => setMaxPrice(maxPrice === chip.val ? 0 : chip.val)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  maxPrice === chip.val
                    ? "border-gold bg-gold text-emerald-dark"
                    : "border-line bg-white text-ink hover:border-gold"
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-muted">{products.length} pieces</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as ProductFilterOptions["sort"])}
              aria-label="Sort products"
              className="rounded-full border border-line bg-white px-3.5 py-1.5 text-xs text-ink focus:border-emerald-brand focus:outline-none"
            >
              <option value="popular">Popular</option>
              <option value="new">New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>
        </div>
      </div>

      {/* Layout */}
      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="hidden rounded-2xl border border-line bg-white p-5 lg:block lg:self-start">
          {FilterPanel}
        </aside>

        <div>
          {products.length === 0 ? (
            <div className="rounded-2xl border border-line bg-white py-16 text-center">
              <p className="font-serif text-2xl text-emerald-brand">No matching pieces found</p>
              <p className="mt-1 text-sm text-muted">
                Try relaxing a filter or explore our complete collection.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-5 rounded-full bg-emerald-brand px-6 py-2.5 text-xs font-medium text-ivory"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-[85] flex items-end lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(false)}
            aria-label="Close filters"
            className="fixed inset-0 bg-ink/45"
          />
          <div className="relative z-10 max-h-[82vh] w-full overflow-y-auto rounded-t-3xl bg-ivory p-6 shadow-2xl">
            <div className="mb-4 flex justify-end">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="rounded-full p-1.5 hover:bg-cream"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {FilterPanel}
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-6 w-full rounded-full bg-emerald-brand py-3 text-xs font-semibold tracking-wider text-ivory uppercase"
            >
              Show {products.length} Pieces
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
