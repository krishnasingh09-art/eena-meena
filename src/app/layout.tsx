import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { StoreShell } from "@/components/layout/StoreShell";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0F4C3A",
};

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Eena Meena — Fine Indian Fashion Jewellery for Women",
    template: "%s | Eena Meena",
  },
  description:
    "Discover handcrafted Kundan chokers, antique Temple jhumkas, bridal bangles, embroidered potlis, and hallmarked 92.5 Silver jewellery. Free shipping above ₹499.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://eenameena.com"),
  openGraph: {
    title: "Eena Meena — Fine Indian Fashion Jewellery",
    description:
      "Heritage-inspired Kundan, Temple, Oxidised & 92.5 Silver jewellery designed for modern Indian women.",
    siteName: "Eena Meena",
    locale: "en_IN",
    type: "website",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Eena Meena",
  url: "https://eenameena.com",
  description: "Indian women's fashion jewellery boutique specializing in Kundan, Temple, Oxidised, and 92.5 Silver.",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-98000-00000",
    contactType: "customer service",
    areaServed: "IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-ivory font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <StoreProvider>
          <StoreShell>{children}</StoreShell>
        </StoreProvider>
      </body>
    </html>
  );
}
