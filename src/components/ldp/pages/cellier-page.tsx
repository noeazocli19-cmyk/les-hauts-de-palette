"use client";

import { categoryAccent } from "@/data/wines";
import { PageHeader } from "./page-header";
import { Reveal } from "../reveal";
import { openWineModal } from "../wine-modal";
import { Heart, Trash2, ArrowRight } from "lucide-react";
import { useCellar } from "@/hooks/use-cellar";
import { useWines } from "@/hooks/use-wines";
import { useRouter } from "../page-router";

/**
 * Page Mon Cellier — la sélection personnelle de vins favoris (localStorage).
 */
export function CellierPage() {
  const { ids, count, toggle, clear, ready } = useCellar();
  const { wines } = useWines();
  const { navigate } = useRouter();

  const myWines = wines.filter((w) => ids.includes(w.id));
  const total = myWines.reduce((s, w) => s + w.price, 0);

  return (
    <>
      <PageHeader
        eyebrow="Mon cellier"
        title="Votre sélection"
        highlight="personnelle."
        description="Constituez votre cave virtuelle : ajoutez vos cuvées préférées depuis la collection, retrouvez-les ici à tout moment. Votre cellier est sauvegardé sur cet appareil."
      />

      <section className="relative py-16 px-5 sm:px-8">
        <div className="mx-auto max-w-6xl">
          {!ready ? (
            <div className="py-20 text-center text-foreground/50">Chargement…</div>
          ) : count === 0 ? (
            /* Cellier vide */
            <Reveal>
              <div className="text-center py-20">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-dashed border-border/60 mb-6">
                  <Heart className="h-8 w-8 text-foreground/30" />
                </div>
                <h3 className="display text-3xl mb-3">Votre cellier est vide</h3>
                <p className="text-foreground/60 max-w-md mx-auto mb-8 leading-relaxed">
                  Parcourez notre collection de 26 cuvées et cliquez sur le cœur
                  pour ajouter vos vins préférés à votre cellier personnel.
                </p>
                <button
                  onClick={() => navigate("vins")}
                  className="btn-terra inline-flex items-center gap-2 px-8 py-4 text-sm tracking-[0.18em] uppercase"
                >
                  Explorer la collection
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </Reveal>
          ) : (
            <>
              {/* Récap */}
              <Reveal>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 p-5 glass-panel">
                  <div>
                    <p className="eyebrow text-[var(--terra)] mb-1">
                      {count} cuvée{count > 1 ? "s" : ""} dans votre cellier
                    </p>
                    <p className="text-2xl display">
                      Valeur du cellier :{" "}
                      <span className="text-[var(--terra)]">
                        {total.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                      </span>
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => navigate("vins")}
                      className="text-xs tracking-[0.15em] uppercase border border-border px-5 py-3 text-foreground/70 hover:text-foreground hover:border-foreground/40 transition-colors"
                    >
                      Ajouter d'autres vins
                    </button>
                    <button
                      onClick={clear}
                      className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase border border-red-900/40 px-5 py-3 text-red-400/80 hover:text-red-400 hover:border-red-700/60 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Vider
                    </button>
                  </div>
                </div>
              </Reveal>

              {/* Grille des vins favoris */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {myWines.map((w, i) => {
                  const accent = categoryAccent[w.category];
                  const fav = ids.includes(w.id);
                  return (
                    <Reveal key={w.id} delay={i * 0.05}>
                      <div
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
                            className="absolute inset-0 w-full h-full object-contain p-7 group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 text-[0.6rem] tracking-[0.2em] uppercase bg-foreground/85 text-background">
                            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
                            {w.category}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggle(w.id);
                            }}
                            className="absolute bottom-4 left-4 w-9 h-9 flex items-center justify-center border border-[var(--terra)] bg-[var(--terra)]/20 text-[var(--terra)]"
                            aria-label="Retirer du cellier"
                          >
                            <Heart className="h-4 w-4 fill-current" />
                          </button>
                        </div>
                        <div className="p-5 sm:p-6 border-t border-border/60">
                          <p className="eyebrow text-[var(--terra)] mb-1.5">{w.aoc}</p>
                          <h3 className="display text-xl sm:text-2xl mb-2 leading-tight">{w.name}</h3>
                          <p className="text-sm text-foreground/65 line-clamp-2 mb-3">{w.description}</p>
                          <span className="text-lg font-medium">
                            {w.price.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                          </span>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              {/* CTA commander */}
              <Reveal>
                <div className="mt-12 text-center">
                  <p className="text-foreground/60 mb-4">
                    Prêt à passer commande ?
                  </p>
                  <button
                    onClick={() => navigate("contact")}
                    className="btn-terra inline-flex items-center gap-2 px-8 py-4 text-sm tracking-[0.18em] uppercase"
                  >
                    Commander mon cellier
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </Reveal>
            </>
          )}
        </div>
      </section>
    </>
  );
}
