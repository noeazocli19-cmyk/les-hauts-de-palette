"use client";

import { useEffect, useRef } from "react";
import { company } from "@/data/company";
import { useMouseParallax } from "@/hooks/use-mouse-parallax";
import { useRouter } from "./page-router";
import { ArrowDown, Wine } from "lucide-react";

export function Hero() {
  const bottleRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const mouse = useMouseParallax(1);
  const { navigate } = useRouter();

  // Cinematic scroll : produit descend + fade au scroll
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = window.innerHeight;
        const p = Math.min(1, y / max);
        if (bottleRef.current) {
          bottleRef.current.style.transform = `translateY(${p * 80}px) scale(${
            1 - p * 0.08
          })`;
          bottleRef.current.style.opacity = `${1 - p * 1.3}`;
        }
        if (heroRef.current) {
          heroRef.current.style.opacity = `${1 - p * 0.8}`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="accueil"
      ref={heroRef}
      className="relative min-h-[100svh] w-full overflow-hidden grain"
    >
      {/* Halo terracotta */}
      <div
        ref={glowRef}
        className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(235,103,50,0.22) 0%, rgba(235,103,50,0.06) 40%, transparent 70%)",
          transform: `translate(-50%, -50%) translate(${mouse.x * 20}px, ${
            mouse.y * 20
          }px)`,
          transition: "transform 0.3s ease-out",
        }}
      />

      {/* Contenu */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 min-h-[100svh] flex flex-col">
        {/* Eyebrow top */}
        <div
          className="pt-28 sm:pt-32 flex justify-center"
          style={{
            opacity: 1,
            animation: "fadeIn 1s ease 0.3s both",
          }}
        >
          <div className="flex items-center gap-3 text-[0.65rem] sm:text-xs tracking-[0.35em] uppercase text-foreground/60">
            <span className="h-px w-8 bg-[var(--terra)]" />
            <span>Maison YUNG · Bordeaux</span>
            <span className="h-px w-8 bg-[var(--terra)]" />
          </div>
        </div>

        {/* Bouteille réelle + titre — composition centrée */}
        <div className="flex-1 flex flex-col items-center justify-center relative gap-2">
          {/* Bouteille — vraie photo, parallaxe + tilt */}
          <div
            ref={bottleRef}
            className="relative z-10"
            style={{
              transform: `translate(${mouse.x * -18}px, ${mouse.y * -12}px) rotateY(${
                mouse.x * 6
              }deg) rotateX(${mouse.y * -4}deg)`,
              transition: "transform 0.25s ease-out",
              transformStyle: "preserve-3d",
            }}
          >
            <div className="relative">
              {/* Reflet bouteille */}
              <div
                className="absolute inset-0 blur-2xl opacity-50"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 60%, rgba(122,46,30,0.4), transparent 70%)",
                  transform: "scale(1.2)",
                }}
              />
              <img
                src="/ldp/wines/chateau-das-graves-rouge.png"
                alt="Château D'As — Graves Rouge, Les Hauts de Palette"
                className="relative h-[34vh] sm:h-[42vh] max-h-[460px] w-auto object-contain"
                style={{
                  filter:
                    "drop-shadow(0 30px 50px rgba(58,26,18,0.45)) drop-shadow(0 0 30px rgba(235,103,50,0.15))",
                }}
              />
            </div>
          </div>

          {/* Titre sous la bouteille */}
          <h1
            className="display text-[12vw] sm:text-[9vw] lg:text-[7.5vw] leading-[0.9] text-foreground text-center relative z-10"
            style={{ letterSpacing: "-0.03em" }}
          >
            <span className="block reveal-line">
              <span style={{ animation: "revealUp 1s ease 0.5s both" }}>
                Les Hauts
              </span>
            </span>
            <span className="block reveal-line">
              <span style={{ animation: "revealUp 1s ease 0.7s both" }}>
                de Palette
              </span>
            </span>
          </h1>
        </div>

        {/* Bas du hero : tagline + CTA */}
        <div className="pb-10 sm:pb-14 flex flex-col items-center gap-6 relative z-20">
          <p
            className="text-base sm:text-lg text-foreground/70 max-w-md text-center font-body"
            style={{
              opacity: 0,
              animation: "fadeIn 0.8s ease 1.2s forwards",
            }}
          >
            {company.tagline}
          </p>

          <div
            className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4"
            style={{
              opacity: 0,
              animation: "fadeIn 0.8s ease 1.4s forwards",
            }}
          >
            <button
              onClick={() => navigate("vins")}
              className="group inline-flex items-center gap-2 px-7 py-3.5 border border-foreground/80 text-foreground text-sm tracking-[0.18em] uppercase hover:bg-foreground hover:text-background transition-all duration-500"
            >
              <Wine className="h-4 w-4" />
              Découvrir les vins
            </button>
            <button
              onClick={() => navigate("contact")}
              className="btn-terra inline-flex items-center gap-2 px-7 py-3.5 text-sm tracking-[0.18em] uppercase"
            >
              Commander
            </button>
          </div>

          {/* Indicateur scroll — défile vers la section suivante */}
          <button
            onClick={() =>
              window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
            }
            className="absolute -bottom-2 sm:bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-foreground/40 hover:text-[var(--terra)] transition-colors"
            aria-label="Défiler vers le bas"
            style={{
              opacity: 0,
              animation: "fadeIn 0.8s ease 1.8s forwards",
            }}
          >
            <span className="text-[0.6rem] tracking-[0.3em] uppercase">Scroll</span>
            <ArrowDown className="h-4 w-4 animate-bounce" style={{ animationDuration: "2s" }} />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes revealUp {
          from { transform: translateY(110%); }
          to { transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
