"use client";

import { Reveal } from "./reveal";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="relative py-28 sm:py-40 px-5 sm:px-8 overflow-hidden text-cream">
      {/* Halo terra */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] max-w-[900px] max-h-[900px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(235,103,50,0.12) 0%, transparent 60%)",
        }}
      />

      {/* Grain */}
      <div className="absolute inset-0 grain opacity-50" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="eyebrow text-[var(--terra)] mb-6">Parlons de votre cave</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="display text-5xl sm:text-7xl lg:text-8xl leading-[0.98] mb-8">
            Donnons vie à
            <br />
            <span className="text-[var(--terra)]">votre prochaine</span>
            <br />
            dégustation.
          </h2>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="text-lg text-cream/60 max-w-xl mx-auto mb-12 leading-relaxed">
            Particulier, professionnel, amateur de grands terroirs : notre famille
            vous conseille et vous accompagne dans le choix de vos vins.
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="btn-terra group inline-flex items-center gap-3 px-8 py-4 text-sm tracking-[0.2em] uppercase"
            >
              Commander
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#chateaux"
              className="inline-flex items-center gap-3 px-8 py-4 text-sm tracking-[0.2em] uppercase border border-cream/30 text-cream/80 hover:bg-cream hover:text-[oklch(0.17_0.012_40)] transition-all duration-500"
            >
              Voir les châteaux
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
