import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";
import { getProductBySku } from "@/lib/data/products";
import { sanitizeText } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Search Jewellery",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const query = sanitizeText(params.q || "", 80);

  if (query) {
    const exactSku = getProductBySku(query);
    if (exactSku) {
      redirect(`/product/${exactSku.slug}`);
    }
  }

  return (
    <ShopCatalogClient
      title={query ? `Results for "${query}"` : "Search Our Collection"}
      subtitle={
        query
          ? "Showing matching handcrafted pieces by name, SKU, style or occasion."
          : "Try searching for Kundan, jhumkas, potli, 92.5 silver, or an exact SKU like EM-NCK-101."
      }
      initialQuery={query}
    />
  );
}
