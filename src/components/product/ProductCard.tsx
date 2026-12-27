"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatINR } from "@/lib/utils";
import { useStore } from "@/components/providers/StoreProvider";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wished = isWishlisted(product.id);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line/80 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-[0_12px_32px_rgba(15,76,58,0.08)]">
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-cream">
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col gap-1.5">
          {product.discountPercent > 0 && (
            <span className="rounded-full bg-emerald-brand px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-ivory">
              {product.discountPercent}% OFF
            </span>
          )}
          {product.isNew && (
            <span className="rounded-full bg-ivory/95 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-brand ring-1 ring-gold/40">
              New
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-ivory/90 text-emerald-brand backdrop-blur-sm transition-transform hover:scale-110"
        >
          <Heart className={`h-4 w-4 ${wished ? "fill-rose-500 text-rose-500" : ""}`} />
        </button>

        {/* Quick Add Overlay on Desktop / Always subtle */}
        <div className="absolute inset-x-2.5 bottom-2.5 translate-y-1 opacity-95 transition-all duration-300 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <button
            type="button"
            disabled={product.stock === 0}
            onClick={() => addToCart(product)}
            className="flex w-full items-center justify-center gap-1.5 rounded-full bg-emerald-brand/95 px-3 py-2 text-xs font-medium tracking-wide text-ivory backdrop-blur-sm transition hover:bg-emerald-dark disabled:opacity-50"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-gold-light" />
            <span>{product.stock === 0 ? "Sold Out" : "Add to Bag"}</span>
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col p-3.5">
        <div className="mb-1 flex items-center justify-between gap-2 text-[11px] text-muted">
          <span className="truncate uppercase tracking-wider">{product.styleTag}</span>
          <span className="inline-flex shrink-0 items-center gap-0.5 font-medium text-ink">
            <Star className="h-3 w-3 fill-gold text-gold" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="line-clamp-2 font-serif text-[17px] leading-snug font-medium text-ink transition hover:text-emerald-brand"
        >
          {product.name}
        </Link>

        <div className="mt-auto flex items-baseline gap-2 pt-2.5">
          <span className="text-sm font-semibold text-emerald-brand">
            {formatINR(product.price)}
          </span>
          {product.mrp > product.price && (
            <span className="text-xs text-muted line-through">
              {formatINR(product.mrp)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
