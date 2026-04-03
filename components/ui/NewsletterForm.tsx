"use client";

import { useState } from "react";
import { BRAND_NAME, BRAND_PRIMARY_TAGLINE } from "@/lib/brand";

export function NewsletterForm() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Terima kasih telah berlangganan!");
    setEmail("");
  };

  return (
    <div className="border border-border p-6 md:p-8 text-center bg-background">
      <h2 className="text-xl font-bold font-heading mb-2 uppercase tracking-tight text-foreground">{BRAND_NAME} Newsletter</h2>
      <p className="text-muted-foreground mb-6 text-sm mx-auto font-sans leading-relaxed">
        Ringkasan berita teknologi penting, insight ringkas, dan update cepat dikirim ke kotak masuk Anda. {BRAND_PRIMARY_TAGLINE}.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 relative">
        <input 
          type="email" 
          required 
          placeholder="Alamat email Anda" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 border border-border bg-background focus:outline-none focus:border-accent transition-colors text-foreground text-sm font-sans rounded-none"
        />
        <button type="submit" className="w-full px-6 py-3 bg-foreground text-background font-bold uppercase tracking-wider text-xs hover:bg-accent hover:text-white transition-colors rounded-none whitespace-nowrap border border-foreground">
          Subscribe
        </button>
      </form>
    </div>
  );
}
