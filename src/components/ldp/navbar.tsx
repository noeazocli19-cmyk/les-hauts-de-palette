"use client";

import { useEffect, useState } from "react";
import { nav, company } from "@/data/company";
import { Menu, X, Phone, Heart, UtensilsCrossed } from "lucide-react";
import { useRouter, type PageId } from "./page-router";
import { useCellar } from "@/hooks/use-cellar";
import { AdaptiveLogo } from "@/components/theme/adaptive-logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { page, navigate } = useRouter();
  const { count } = useCellar();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const go = (p: PageId) => {
    setMobileOpen(false);
    navigate(p);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-nav py-3" : "bg-transparent py-5 sm:py-6"
        }`}
        style={{ top: "var(--banner-h, 0px)" }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between">
          {/* Logo — blanc sur fond sombre */}
          <button
            onClick={() => go("accueil")}
            className="flex items-center gap-2 shrink-0"
            aria-label="Les Hauts de Palette — accueil"
          >
            <AdaptiveLogo
              className={`transition-all duration-500 ${
                scrolled ? "h-9" : "h-10 sm:h-12"
              } w-auto`}
            />
          </button>

          {/* Nav desktop */}
          <nav className="hidden lg:flex items-center gap-9">
            {nav.map((item) => (
              <button
                key={item.href}
                onClick={() => go(item.page)}
                className={`link-underline text-[0.82rem] tracking-wide transition-colors ${
                  page === item.page
                    ? "text-[var(--terra)]"
                    : "text-foreground/75 hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => go("accords")}
              className="flex items-center gap-1.5 text-[0.75rem] tracking-wide text-foreground/60 hover:text-[var(--terra)] transition-colors"
              aria-label="Accords mets-vins"
            >
              <UtensilsCrossed className="h-3.5 w-3.5" />
              <span>Accords</span>
            </button>
            <button
              onClick={() => go("cellier")}
              className="relative flex items-center gap-1.5 text-[0.75rem] tracking-wide text-foreground/60 hover:text-[var(--terra)] transition-colors"
              aria-label="Mon cellier"
            >
              <Heart className="h-4 w-4" />
              <span>Cellier</span>
              {count > 0 && (
                <span className="ml-0.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[0.6rem] font-semibold bg-[var(--terra)] text-white rounded-full">
                  {count}
                </span>
              )}
            </button>
            <a
              href={`tel:${company.phoneHref}`}
              className="flex items-center gap-2 text-[0.78rem] text-foreground/70 hover:text-[var(--terra)] transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              <span className="tabular-nums">{company.phone}</span>
            </a>
            <ThemeToggle />
            <button
              onClick={() => go("contact")}
              className="btn-terra px-5 py-2.5 text-[0.78rem] tracking-[0.18em] uppercase rounded-none font-medium"
            >
              Commander
            </button>
          </div>

          {/* Burger mobile */}
          <button
            className="lg:hidden flex flex-col items-center justify-center w-10 h-10 -mr-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu"
          >
            <span className="block w-6 h-px bg-foreground mb-1.5" />
            <span className="block w-6 h-px bg-foreground mb-1.5" />
            <span className="block w-4 h-px bg-foreground ml-auto" />
          </button>
        </div>
      </header>

      {/* Menu mobile fullscreen */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-all duration-700 ${
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
        style={{ background: "oklch(0.10 0.012 40)" }}
        aria-hidden={!mobileOpen}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <AdaptiveLogo force="blanc" className="h-10 w-auto" />
          <div className="flex items-center gap-2">
            <ThemeToggle className="border-white/20 text-white/80 hover:text-[var(--terra)]" />
            <button
              className="text-white/80 w-10 h-10 flex items-center justify-center"
              onClick={() => setMobileOpen(false)}
              aria-label="Fermer le menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        <nav className="flex flex-col items-center justify-center h-[calc(100%-160px)] gap-1">
          {nav.map((item, i) => (
            <button
              key={item.href}
              onClick={() => go(item.page)}
              className={`display text-4xl sm:text-5xl transition-colors py-2 ${
                page === item.page
                  ? "text-[var(--terra)]"
                  : "text-white/90 hover:text-[var(--terra)]"
              }`}
              style={{
                opacity: mobileOpen ? 1 : 0,
                transform: mobileOpen ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.6s ease ${0.15 + i * 0.07}s, transform 0.6s ease ${
                  0.15 + i * 0.07
                }s`,
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 inset-x-0 px-5 pb-8">
          {/* Liens secondaires */}
          <div
            className="flex items-center justify-center gap-6 mb-5"
            style={{
              opacity: mobileOpen ? 1 : 0,
              transition: "opacity 0.6s ease 0.6s",
            }}
          >
            <button
              onClick={() => go("accords")}
              className="flex items-center gap-1.5 text-xs tracking-wide text-white/60 hover:text-[var(--terra)]"
            >
              <UtensilsCrossed className="h-3.5 w-3.5" />
              Accords
            </button>
            <button
              onClick={() => go("cellier")}
              className="flex items-center gap-1.5 text-xs tracking-wide text-white/60 hover:text-[var(--terra)]"
            >
              <Heart className="h-3.5 w-3.5" />
              Cellier
              {count > 0 && (
                <span className="inline-flex items-center justify-center min-w-[16px] h-[16px] px-1 text-[0.55rem] font-semibold bg-[var(--terra)] text-white rounded-full">
                  {count}
                </span>
              )}
            </button>
          </div>
          <button
            onClick={() => go("contact")}
            className="btn-terra block w-full py-4 text-center text-sm tracking-[0.2em] uppercase rounded-none"
            style={{
              opacity: mobileOpen ? 1 : 0,
              transition: "opacity 0.6s ease 0.7s",
            }}
          >
            Commander
          </button>
          <div className="mt-5 flex items-center justify-center gap-6 text-white/50 text-xs">
            <a href={`tel:${company.phoneHref}`} className="hover:text-white">
              {company.phone}
            </a>
            <span>•</span>
            <span>{company.address.city}</span>
          </div>
        </div>
      </div>
    </>
  );
}
