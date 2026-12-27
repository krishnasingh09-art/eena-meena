"use client";

import Link from "next/link";
import { useState } from "react";
import { Camera, MessageCircle, ShieldCheck } from "lucide-react";

export function StoreFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="mt-20 bg-emerald-brand pb-20 text-ivory lg:pb-0">
      <div className="gold-divider" />
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="font-serif text-3xl font-semibold tracking-wide text-ivory">
              Eena Meena
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-ivory/75">
              Thoughtfully handcrafted Indian fashion jewellery celebrating heritage Kundan,
              Temple, Oxidised & hallmarked 92.5 Silver artistry for modern women.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/25 text-ivory transition hover:border-gold hover:text-gold-light"
              >
                <Camera className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/919800000000"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/25 text-ivory transition hover:border-gold hover:text-gold-light"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-serif text-xl font-medium text-gold-light">Explore</h3>
            <ul className="mt-3 space-y-2 text-sm text-ivory/80">
              <li><Link href="/shop" className="hover:text-ivory">Shop All</Link></li>
              <li><Link href="/category/necklaces" className="hover:text-ivory">Necklaces & Chokers</Link></li>
              <li><Link href="/category/earrings" className="hover:text-ivory">Jhumkas & Earrings</Link></li>
              <li><Link href="/category/bangles" className="hover:text-ivory">Bridal Bangles</Link></li>
              <li><Link href="/category/silver-925" className="hover:text-ivory">92.5 Sterling Silver</Link></li>
              <li><Link href="/category/wedding" className="hover:text-ivory">Wedding Store</Link></li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-serif text-xl font-medium text-gold-light">Care & Policies</h3>
            <ul className="mt-3 space-y-2 text-sm text-ivory/80">
              <li><Link href="/about" className="hover:text-ivory">Our Story</Link></li>
              <li><Link href="/contact" className="hover:text-ivory">Contact & Stores</Link></li>
              <li><Link href="/faq" className="hover:text-ivory">FAQs</Link></li>
              <li><Link href="/shipping-policy" className="hover:text-ivory">Shipping Policy</Link></li>
              <li><Link href="/return-policy" className="hover:text-ivory">15-Day Easy Returns</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-ivory">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-ivory">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-serif text-xl font-medium text-gold-light">Join the Inner Circle</h3>
            <p className="mt-3 text-sm text-ivory/75">
              Unlock early access to festive drops and enjoy 10% off your first treasure.
            </p>
            {subscribed ? (
              <p className="mt-4 rounded-xl bg-emerald-soft/60 px-4 py-2.5 text-xs text-gold-light">
                Welcome to Eena Meena! Use code <strong>WELCOME10</strong> at checkout.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="rounded-full border border-ivory/25 bg-emerald-dark/60 px-4 py-2.5 text-xs text-ivory placeholder:text-ivory/50 focus:border-gold focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-gold px-5 py-2.5 text-xs font-semibold tracking-wider text-emerald-dark uppercase transition hover:bg-gold-light"
                >
                  Subscribe
                </button>
              </form>
            )}
            <p className="mt-4 text-xs text-ivory/70">
              WhatsApp Concierge: +91 98000 00000
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ivory/15 pt-6 text-xs text-ivory/70 md:flex-row">
          <p>© {new Date().getFullYear()} Eena Meena (eenameena.com). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-ivory/20 px-2.5 py-1">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-light" /> Secure Checkout
            </span>
            <span className="rounded-full border border-ivory/20 px-2.5 py-1">UPI</span>
            <span className="rounded-full border border-ivory/20 px-2.5 py-1">Visa / Mastercard</span>
            <span className="rounded-full border border-ivory/20 px-2.5 py-1">Netbanking</span>
            <span className="rounded-full border border-ivory/20 px-2.5 py-1">COD</span>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919800000000?text=Hi%20Eena%20Meena%2C%20I%20need%20help%20choosing%20a%20jewellery%20piece"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-24 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 lg:bottom-6 lg:right-6"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </footer>
  );
}
