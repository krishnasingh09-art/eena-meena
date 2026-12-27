"use client";

import { useState } from "react";
import { MapPin, MessageCircle, Send } from "lucide-react";
import { ContactFormSchema } from "@/lib/validators";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = ContactFormSchema.safeParse({ name, email, subject, message });
    if (!res.success) {
      setStatus({ ok: false, text: res.error.issues[0].message });
      return;
    }
    setStatus({ ok: true, text: "Thank you! Our concierge team will respond within 24 hours." });
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 md:px-6">
      <h1 className="font-serif text-4xl font-semibold text-emerald-brand md:text-5xl">
        Contact & Boutiques
      </h1>
      <p className="mt-2 text-sm text-muted">
        Styling help, bridal trousseau queries, or order support—we&apos;re a message away.
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-line bg-white p-6">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="w-full rounded-xl border border-line bg-ivory px-4 py-2.5 text-xs focus:border-emerald-brand focus:outline-none"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            className="w-full rounded-xl border border-line bg-ivory px-4 py-2.5 text-xs focus:border-emerald-brand focus:outline-none"
          />
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject (e.g., Bridal Styling / Order Help)"
            className="w-full rounded-xl border border-line bg-ivory px-4 py-2.5 text-xs focus:border-emerald-brand focus:outline-none"
          />
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="How can we help?"
            className="w-full rounded-xl border border-line bg-ivory px-4 py-2.5 text-xs focus:border-emerald-brand focus:outline-none"
          />
          {status && (
            <p className={`text-xs ${status.ok ? "text-emerald-brand" : "text-rose-600"}`}>
              {status.text}
            </p>
          )}
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-brand px-6 py-2.5 text-xs font-semibold tracking-wider text-ivory uppercase"
          >
            <Send className="h-3.5 w-3.5" /> Send Message
          </button>
        </form>

        <div className="space-y-4">
          <div className="rounded-2xl border border-gold/40 bg-cream/80 p-6">
            <h2 className="font-serif text-2xl font-medium text-emerald-brand">WhatsApp Concierge</h2>
            <p className="mt-1 text-xs text-muted">Mon–Sat, 10 AM to 7 PM IST</p>
            <a
              href="https://wa.me/919800000000"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 text-xs text-muted">
            <h2 className="mb-3 flex items-center gap-1.5 font-serif text-2xl font-medium text-emerald-brand">
              <MapPin className="h-5 w-5 text-gold-dark" /> Visit Our Stores
            </h2>
            <p><strong className="text-ink">New Delhi:</strong> M-42, South Extension Part II, 110049</p>
            <p className="mt-2"><strong className="text-ink">Mumbai:</strong> 16th Road, Pali Hill, Bandra West, 400050</p>
            <p className="mt-2"><strong className="text-ink">Jaipur Atelier:</strong> Sitapura Industrial Area, Phase III, 302022</p>
          </div>
        </div>
      </div>
    </div>
  );
}
