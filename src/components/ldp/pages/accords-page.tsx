"use client";

import { useState } from "react";
import { foodPairings, categoryAccent, type WineCategory } from "@/data/wines";
import { PageHeader } from "./page-header";
import { Reveal } from "../reveal";
import { openWineModal } from "../wine-modal";
import { ArrowUpRight, Heart } from "lucide-react";
import { useCellar } from "@/hooks/use-cellar";
import { useWines } from "@/hooks/use-wines";

/**
 * Page Accords mets-vins — sélectionnez un plat, le site suggère les vins.
 */
export function AccordsPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const { has, toggle } = useCellar();
  const { wines } = useWines();

  const active = foodPairings.find((f) => f.id === selected);
  const suggested = active
    ? wines.filter((w) => active.categories.includes(w.category)).slice(0, 6)
    : [];

  return (
    <>
      <PageHeader
        eyebrow="Accords mets-vins"
        title="Quel vin pour"
        highlight="quel plat ?"
        description="L'accord parfait sublime le plat et le vin. Sélectionnez votre plat, nous vous suggérons les cuvées de notre collection qui s'accordent le mieux — du rouge charpenté pour la viande au Sauternes doré pour le fromage bleu."
      />

      <section className="relative py-16 px-5 sm:px-8">
        <div className="mx-auto max-w-6xl">
          {/* Grille des plats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-12">
            {foodPairings.map((f, i) => {
              const isActive = selected === f.id;
              return (
                <Reveal key={f.id} delay={i * 0.05}>
                  <button
                    onClick={() => setSelected(isActive ? null : f.id)}
                    className={`group relative w-full aspect-square flex flex-col items-center justify-center p-4 border transition-all duration-300 ${
                      isActive
                        ? "border-[var(--terra)] bg-[var(--terra)]/10"
                        : "border-border/50 hover:border-foreground/40 bg-card/40"
                    }`}
                    data-cursor="hover"
                  >
                    <span className="text-3xl sm:text-4xl mb-2 transition-transform group-hover:scale-110">
                      {f.emoji}
                    </span>
                    <span
                      className={`text-xs text-center leading-tight ${
                        isActive ? "text-[var(--terra)]" : "text-foreground/70"
                      }`}
                    >
                      {f.dish}
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>

          {/* Suggestions */}
          {active && (
            <Reveal>
              <div className="mb-8 text-center">
                <p className="eyebrow text-[var(--terra)] mb-2">
                  Accord sélectionné
                </p>
                <h3 className="display text-3xl sm:text-4xl mb-2">
                  {active.emoji} {active.dish}
                </h3>
                {active.note && (
                  <p className="text-foreground/60 text-sm">{active.note}</p>
                )}
                <p className="text-foreground/50 text-sm mt-1">
                  {suggested.length} cuvée{suggested.length > 1 ? "s" : ""} suggérée
                  {suggested.length > 1 ? "s" : ""}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {suggested.map((w) => {
                  const accent = categoryAccent[w.category];
                  const fav = has(w.id);
                  return (
                    <div
                      key={w.id}
                      className="group relative bg-card border border-border/60 overflow-hidden cursor-pointer"
                      onClick={() => openWineModal(w)}
                    >
                      <div className="relative aspect-[4/5] bg-gradient-to-b from-[oklch(0.22_0.02_40)] to-[oklch(0.16_0.015_40)]">
                        <div
                          className="absolute inset-0 opacity-60 group-hover:opacity-95 transition-opacity"
                          style={{
                            background: `radial-gradient(ellipse at 50% 55%, ${accent}40, transparent 65%)`,
                          }}
                        />
                        <img
                          src={w.image}
                          alt={`${w.name} — ${w.aoc}`}
                          className="absolute inset-0 w-full h-full object-contain p-5 group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 text-[0.55rem] tracking-[0.15em] uppercase bg-foreground/85 text-background">
                          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
                          {w.category}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggle(w.id);
                          }}
                          className={`absolute bottom-3 left-3 w-8 h-8 flex items-center justify-center border transition-all ${
                            fav
                              ? "border-[var(--terra)] bg-[var(--terra)]/20 text-[var(--terra)]"
                              : "border-white/30 bg-black/40 text-white/70 hover:text-white"
                          }`}
                          aria-label="Ajouter au cellier"
                        >
                          <Heart className={`h-3.5 w-3.5 ${fav ? "fill-current" : ""}`} />
                        </button>
                      </div>
                      <div className="p-4">
                        <p className="eyebrow text-[var(--terra)] text-[0.6rem] mb-1">{w.aoc}</p>
                        <h4 className="display text-base mb-1 leading-tight">{w.name}</h4>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-sm font-medium">
                            {w.price.toLocaleString("fr-FR")} €
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-foreground/40 group-hover:text-[var(--terra)] transition-colors" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          )}

          {/* État initial */}
          {!active && (
            <Reveal>
              <div className="text-center py-12">
                <p className="text-foreground/50 text-lg">
                  ↑ Choisissez un plat pour découvrir nos suggestions d'accords
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
