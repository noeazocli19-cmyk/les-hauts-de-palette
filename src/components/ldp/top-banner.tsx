"use client";

import { useEffect, useState } from "react";
import { Truck, X } from "lucide-react";

/**
 * Bandeau sticky « Livraison offerte dès 12 cartons » — info réelle du site.
 * Dismissible, mémorisé en sessionStorage.
 */
export function TopBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = !!sessionStorage.getItem("ldp-banner");
    } catch {
      /* ignore */
    }
    if (dismissed) return;
    // Petit délai pour laisser le loader s'estomper
    const t = setTimeout(() => {
      setShow(true);
      document.documentElement.style.setProperty("--banner-h", "36px");
    }, 1600);
    return () => {
      clearTimeout(t);
      document.documentElement.style.setProperty("--banner-h", "0px");
    };
  }, []);

  const close = () => {
    setShow(false);
    document.documentElement.style.setProperty("--banner-h", "0px");
    try {
      sessionStorage.setItem("ldp-banner", "1");
    } catch {
      /* ignore */
    }
  };

  if (!show) return null;

  return (
    <div className="fixed top-0 inset-x-0 z-[56] bg-[var(--terra)] text-white text-center text-xs sm:text-sm py-2 px-10 flex items-center justify-center gap-2 h-9">
      <Truck className="h-3.5 w-3.5 shrink-0" />
      <span className="tracking-wide">
        <strong className="font-semibold">Livraison offerte</strong> pour toute
        commande à partir de 12 cartons, en France.
      </span>
      <button
        onClick={close}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center hover:bg-white/20 transition-colors"
        aria-label="Fermer le bandeau"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
