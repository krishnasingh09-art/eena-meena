import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";
import type { ProductFilterOptions } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Shop All Jewellery",
  description:
    "Browse handcrafted Kundan necklaces, Temple jhumkas, bridal bangles, embroidered potlis, and 92.5 Silver jewellery at Eena Meena.",
};

interface ShopPageProps {
  searchParams: Promise<{
    category?: string;
    style?: string;
    occasion?: string;
    maxPrice?: string;
    sort?: string;
  }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const maxPrice = params.maxPrice ? Number(params.maxPrice) : 0;

  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl p-10 text-sm text-muted">Loading collection...</div>}>
      <ShopCatalogClient
        title="The Eena Meena Collection"
        subtitle="Handcrafted Indian fashion jewellery, hallmarked 92.5 silver, artisanal potlis & fine floral fragrances."
        initialCategory={params.category || "all"}
        initialStyle={params.style || ""}
        initialOccasion={params.occasion || ""}
        initialMaxPrice={Number.isFinite(maxPrice) ? maxPrice : 0}
        initialSort={(params.sort as ProductFilterOptions["sort"]) || "popular"}
      />
    </Suspense>
  );
}
