"use client";

import { useEffect, useState } from "react";
import { company } from "@/data/company";
import { Phone, X } from "lucide-react";

/**
 * Bouton flottant de contact (téléphone officiel).
 * Pas de WhatsApp officiel détecté → on utilise le téléphone.
 */
export function FloatingContact() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-40 transition-all duration-500 ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-10 pointer-events-none"
      }`}
    >
      {/* Panel dépliant */}
      <div
        className={`absolute bottom-full right-0 mb-3 w-64 bg-card border border-border shadow-2xl overflow-hidden transition-all duration-400 ${
          open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <div className="bg-[oklch(0.17_0.012_40)] text-cream p-4">
          <p className="eyebrow text-[var(--terra)] mb-1">Une question ?</p>
          <p className="display text-lg leading-tight">Appelez-nous</p>
        </div>
        <div className="p-4">
          <a
            href={`tel:${company.phoneHref}`}
            className="block text-lg text-foreground hover:text-[var(--terra)] transition-colors tabular-nums"
          >
            {company.phone}
          </a>
          <p className="text-xs text-foreground/50 mt-2 leading-relaxed">
            {company.hours}
          </p>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-3 block text-center text-xs tracking-[0.2em] uppercase border border-border py-2.5 hover:bg-foreground hover:text-background transition-colors"
          >
            Formulaire
          </a>
        </div>
      </div>

      {/* Bouton */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative w-14 h-14 rounded-full btn-terra flex items-center justify-center pulse-ring"
        aria-label={open ? "Fermer le contact" : "Ouvrir le contact"}
        data-cursor="hover"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <Phone className="h-5 w-5" />
        )}
      </button>
    </div>
  );
}
