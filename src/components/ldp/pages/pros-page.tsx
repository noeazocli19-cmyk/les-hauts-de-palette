"use client";

import { PageHeader } from "./page-header";
import { Reveal } from "../reveal";
import { useRouter } from "../page-router";
import { wineCategories, categoryAccent } from "@/data/wines";
import { ArrowRight, FileText, Globe2, Truck } from "lucide-react";

const PROS_PERKS = [
  {
    icon: Globe2,
    title: "France & Export",
    desc: "Un catalogue BtoB pensé pour la commercialisation sur le territoire français et à l'export.",
  },
  {
    icon: FileText,
    title: "Fiches techniques",
    desc: "Documentation détaillée, assemblages et caractéristiques disponibles sur simple demande.",
  },
  {
    icon: Truck,
    title: "Tarifs négociés",
    desc: "Une grille tarifaire professionnelle adaptée aux volumes et à votre canal de distribution.",
  },
];

/**
 * Page Professionnels — catalogue BtoB.
 */
export function ProsPage() {
  const { navigate } = useRouter();

  // Les 4 couleurs principales pour le catalogue pro
  const catalog = wineCategories.filter((c) => c.short !== "Crémant").slice(0, 4);

  return (
    <>
      <PageHeader
        eyebrow="Professionnels"
        title="Professionnels"
        highlight="— BtoB"
        description="Découvrez notre catalogue destiné à la commercialisation de nos produits en BtoB sur la France et à l'export. Nos vins sont soigneusement élaborés avec un large choix d'appellations, un design adapté à tous les types de consommateurs et différentes gammes de prix."
      />

      {/* Atouts pro */}
      <section className="px-5 sm:px-8 pb-16">
        <div className="mx-auto max-w-6xl grid gap-4 sm:grid-cols-3">
          {PROS_PERKS.map((perk, i) => (
            <Reveal key={perk.title} delay={i * 0.08}>
              <div className="glass-panel h-full rounded-2xl p-6">
                <perk.icon className="size-6 text-[var(--terra)] mb-4" />
                <h3 className="font-heading text-lg text-cream mb-2">
                  {perk.title}
                </h3>
                <p className="text-sm text-foreground/65 leading-relaxed">
                  {perk.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Catalogue par couleur */}
      <section className="px-5 sm:px-8 pb-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mb-10 flex items-center gap-3">
              <span className="h-px w-10 bg-[var(--terra)]" />
              <h2 className="eyebrow text-[var(--terra)]">
                Catalogue par couleur
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {catalog.map((cat, i) => {
              const accent = categoryAccent[cat.category];
              return (
                <Reveal key={cat.short} delay={i * 0.08}>
                  <div className="glass-panel group h-full overflow-hidden rounded-2xl">
                    <div className="relative aspect-[4/5] overflow-hidden">
                      <div
                        className="absolute inset-0 z-10"
                        style={{
                          background: `radial-gradient(circle at 50% 40%, ${accent}33, transparent 65%)`,
                        }}
                      />
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="h-full w-full object-contain p-6 transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        className="absolute top-4 right-4 z-20 flex h-12 w-12 items-center justify-center rounded-full text-sm font-medium text-white"
                        style={{ background: accent }}
                      >
                        {cat.count}
                      </div>
                    </div>
                    <div className="border-t border-foreground/10 p-5">
                      <h3 className="font-heading text-xl text-cream mb-1">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-foreground/55 leading-relaxed">
                        {cat.desc}
                      </p>
                      <p className="mt-3 text-xs text-[var(--terra)]">
                        {cat.count} cuvée{cat.count > 1 ? "s" : ""} disponible
                        {cat.count > 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA contact pro */}
      <section className="px-5 sm:px-8 pb-24">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="glass-panel-strong rounded-2xl p-8 sm:p-12 text-center">
              <p className="eyebrow text-[var(--terra)] mb-4">
                Équipe commerciale
              </p>
              <h3 className="display text-2xl sm:text-3xl text-cream mb-4 leading-tight">
                Tarifs &amp; fiches techniques
              </h3>
              <p className="text-foreground/65 max-w-xl mx-auto mb-8 leading-relaxed">
                Pour toute demande de tarifs et de fiches techniques, contactez
                notre équipe commerciale. Nous vous accompagnons dans le choix
                des cuvées adaptées à votre clientèle et à votre circuit de
                distribution.
              </p>
              <button
                onClick={() => navigate("contact")}
                className="btn-terra inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
              >
                Contacter l'équipe commerciale
                <ArrowRight className="size-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
