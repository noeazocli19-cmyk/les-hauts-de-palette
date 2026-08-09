"use client";

import { Hero } from "../hero";
import { Intro } from "../intro";
import { Stats } from "../stats";
import { CTA } from "../cta";
import { Reveal } from "../reveal";
import { categoryAccent } from "@/data/wines";
import { useWines } from "@/hooks/use-wines";
import { useRouter } from "../page-router";
import { ArrowUpRight } from "lucide-react";

/**
 * Page d'accueil — ouverture cinématique, intro, chiffres,
 * aperçu des vins phares et appel à l'action.
 */
export function HomePage() {
  const { navigate } = useRouter();
  const { wines } = useWines();
  // Sélection diverse : un rouge, un blanc, un rosé (couleurs emblématiques).
  const featured = [
    wines.find((w) => w.id === "chateau-das-graves-rouge"),
    wines.find((w) => w.id === "chateau-de-portets-graves-blanc"),
    wines.find((w) => w.id === "haut-das-bordeaux-rose"),
  ].filter(Boolean) as typeof wines;

  return (
    <>
      <Hero />
      <Intro />
      <Stats />

      {/* Aperçu des vins phares */}
      <section className="relative py-24 sm:py-32 px-5 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <Reveal>
                <p className="eyebrow text-[var(--terra)] mb-4">Nos vins</p>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="display text-5xl sm:text-7xl leading-[1.02] max-w-2xl">
                  Des vins nés de
                  <br />
                  <span className="text-foreground/40">huit terroirs.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.2}>
              <p className="text-foreground/60 max-w-xs leading-relaxed mb-4">
                Vingt-six cuvées en cinq couleurs, de l'apéritif au grand terroir
                de garde.
              </p>
              <button
                onClick={() => navigate("vins")}
                className="group inline-flex items-center gap-2 text-sm tracking-[0.18em] uppercase text-foreground/80 hover:text-[var(--terra)] transition-colors"
              >
                Voir toute la collection
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((wine, i) => {
              const accent = categoryAccent[wine.category];
              return (
                <Reveal key={wine.id} delay={i * 0.1}>
                  <button
                    onClick={() => navigate("vins")}
                    className="group block w-full text-left glass-panel overflow-hidden cursor-pointer transition-transform duration-500 hover:-translate-y-1"
                    data-cursor="hover"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-[oklch(0.22_0.02_40)] to-[oklch(0.16_0.015_40)]">
                      <div
                        className="absolute inset-0 opacity-70 group-hover:opacity-100 transition-opacity duration-700"
                        style={{
                          background: `radial-gradient(ellipse at 50% 55%, ${accent}40, transparent 65%)`,
                        }}
                      />
                      <img
                        src={wine.image}
                        alt={`${wine.name} — ${wine.aoc}, Les Hauts de Palette`}
                        className="absolute inset-0 w-full h-full object-contain p-8 transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <span className="absolute top-5 right-5 inline-flex items-center gap-1.5 px-3 py-1 text-[0.6rem] tracking-[0.2em] uppercase bg-foreground/85 text-background">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: accent }}
                        />
                        {wine.category}
                      </span>
                    </div>
                    <div className="p-6 border-t border-border/60">
                      <p className="eyebrow text-[var(--terra)] mb-2">{wine.aoc}</p>
                      <h3 className="display text-2xl mb-2 leading-tight">{wine.name}</h3>
                      <p className="text-sm text-foreground/60 line-clamp-2 mb-4">
                        {wine.description}
                      </p>
                      <span className="text-lg text-foreground font-medium">
                        {wine.price.toLocaleString("fr-FR")} €
                      </span>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
