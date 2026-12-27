import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";
import { CATEGORIES, getCategoryBySlug } from "@/lib/data/products";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return { title: "Category Not Found" };
  return {
    title: cat.name,
    description: `${cat.tagline}. Shop handcrafted ${cat.name.toLowerCase()} at Eena Meena with free shipping above ₹499.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) notFound();

  return (
    <div>
      <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 pt-5 text-xs text-muted md:px-6">
        <Link href="/" className="hover:text-emerald-brand">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-emerald-brand">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{cat.name}</span>
      </nav>
      <ShopCatalogClient title={cat.name} subtitle={cat.tagline} initialCategory={cat.slug} />
      {cat.faq && cat.faq.length > 0 && (
        <section className="mx-auto max-w-4xl px-4 pb-12 md:px-6">
          <h2 className="mb-4 font-serif text-2xl font-medium text-emerald-brand">
            Frequently Asked Questions — {cat.name}
          </h2>
          <div className="space-y-3">
            {cat.faq.map((f) => (
              <details key={f.q} className="rounded-xl border border-line bg-white p-4">
                <summary className="cursor-pointer text-sm font-medium text-ink">{f.q}</summary>
                <p className="mt-2 text-xs leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
