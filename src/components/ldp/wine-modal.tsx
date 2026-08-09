"use client";

import { useCallback, useEffect, useState } from "react";
import { X, Heart, Thermometer, Clock, Wine as WineIcon, Grape } from "lucide-react";
import {
  type Wine,
  categoryAccent,
} from "@/data/wines";
import { useCellar } from "@/hooks/use-cellar";
import { useRouter } from "./page-router";

let openFn: ((w: Wine) => void) | null = null;
/** Ouvre la fiche détaillée d'un vin (accepte l'objet vin directement). */
export function openWineModal(wine: Wine) {
  if (openFn) openFn(wine);
}

/** Fiche détaillée d'un vin — modal cinématique avec dégustation, accords, garde. */
export function WineModal() {
  const [wine, setWine] = useState<Wine | null>(null);
  const [anim, setAnim] = useState(false);
  const { has, toggle } = useCellar();
  const { navigate } = useRouter();

  const close = useCallback(() => {
    setAnim(false);
    document.body.style.overflow = "";
    setTimeout(() => setWine(null), 400);
  }, []);

  useEffect(() => {
    openFn = (w: Wine) => {
      setWine(w);
      setAnim(true);
      document.body.style.overflow = "hidden";
    };
    return () => {
      openFn = null;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  if (!wine) return null;

  const accent = categoryAccent[wine.category];
  const fav = has(wine.id);

  return (
    <div
      className={`fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 transition-opacity duration-300 ${
        anim ? "opacity-100" : "opacity-0"
      }`}
      style={{ background: "rgba(8,5,3,0.75)", backdropFilter: "blur(8px)" }}
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label={`Fiche détaillée — ${wine.name}`}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto glass-panel-strong"
        onClick={(e) => e.stopPropagation()}
        style={{
          transform: anim ? "scale(1) translateY(0)" : "scale(0.96) translateY(20px)",
          opacity: anim ? 1 : 0,
          transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Close */}
        <button
          onClick={close}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-foreground/80 hover:bg-foreground text-background transition-colors"
          aria-label="Fermer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid lg:grid-cols-[1fr_1.2fr]">
          {/* Visuel */}
          <div className="relative aspect-square lg:aspect-auto lg:min-h-[560px] flex items-center justify-center bg-gradient-to-b from-[oklch(0.22_0.02_40)] to-[oklch(0.14_0.015_40)] overflow-hidden">
            <div
              className="absolute inset-0 opacity-80"
              style={{
                background: `radial-gradient(ellipse at 50% 50%, ${accent}50, transparent 65%)`,
              }}
            />
            <img
              src={wine.image}
              alt={`${wine.name} — ${wine.aoc}, Les Hauts de Palette`}
              className="relative h-[60vh] lg:h-[75vh] w-auto object-contain drop-shadow-2xl"
              style={{ filter: "drop-shadow(0 25px 45px rgba(0,0,0,0.5))" }}
            />
            {/* Badge couleur */}
            <div className="absolute top-5 left-5 inline-flex items-center gap-2 px-4 py-2 text-[0.65rem] tracking-[0.2em] uppercase bg-foreground/85 text-background">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: accent }}
              />
              {wine.category}
            </div>
          </div>

          {/* Détails */}
          <div className="p-6 sm:p-8 lg:p-10">
            <p className="eyebrow text-[var(--terra)] mb-2">{wine.aoc}</p>
            <h2 className="display text-3xl sm:text-4xl mb-2 leading-tight">
              {wine.name}
            </h2>
            <p className="text-sm text-foreground/50 mb-6">{wine.chateau}</p>

            <p className="text-foreground/75 leading-relaxed mb-6">
              {wine.description}
            </p>

            {/* Prix + favori */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-border/60">
              <div>
                <p className="text-[0.7rem] tracking-[0.15em] uppercase text-foreground/40 mb-1">
                  Prix public
                </p>
                <span className="text-3xl text-foreground font-medium">
                  {wine.price.toLocaleString("fr-FR", {
                    minimumFractionDigits: 2,
                  })}{" "}
                  €
                </span>
              </div>
              <button
                onClick={() => toggle(wine.id)}
                className={`inline-flex items-center gap-2 px-5 py-3 text-xs tracking-[0.15em] uppercase border transition-all ${
                  fav
                    ? "border-[var(--terra)] bg-[var(--terra)]/10 text-[var(--terra)]"
                    : "border-border text-foreground/70 hover:border-foreground/50"
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${fav ? "fill-current" : ""}`}
                />
                {fav ? "Dans mon cellier" : "Ajouter au cellier"}
              </button>
            </div>

            {/* Caractéristiques */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {wine.millesime && (
                <Spec icon={<WineIcon className="h-4 w-4" />} label="Millésime" value={wine.millesime} />
              )}
              {wine.alcool && (
                <Spec icon={<Grape className="h-4 w-4" />} label="Degré" value={wine.alcool} />
              )}
              {wine.temperature && (
                <Spec icon={<Thermometer className="h-4 w-4" />} label="Service" value={wine.temperature} />
              )}
              {wine.garde && (
                <Spec icon={<Clock className="h-4 w-4" />} label="Garde" value={wine.garde} />
              )}
            </div>

            {/* Cépages */}
            {wine.blend && (
              <div className="mb-6">
                <p className="eyebrow text-foreground/50 mb-2">Assemblage</p>
                <p className="text-sm text-foreground/80">{wine.blend}</p>
              </div>
            )}

            {/* Dégustation */}
            {wine.degustation && (
              <div className="mb-8">
                <p className="eyebrow text-foreground/50 mb-4">
                  Notes de dégustation
                </p>
                <div className="space-y-4">
                  <TastingRow step="Œil" text={wine.degustation.oeil} />
                  <TastingRow step="Nez" text={wine.degustation.nez} />
                  <TastingRow step="Bouche" text={wine.degustation.bouche} />
                </div>
              </div>
            )}

            {/* Accords mets-vins */}
            {wine.accords && wine.accords.length > 0 && (
              <div className="mb-8">
                <p className="eyebrow text-foreground/50 mb-3">
                  Accords mets-vins
                </p>
                <div className="flex flex-wrap gap-2">
                  {wine.accords.map((a) => (
                    <span
                      key={a}
                      className="px-3 py-1.5 text-xs border border-border/60 text-foreground/80"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <button
              onClick={() => {
                close();
                navigate("contact");
              }}
              className="btn-terra w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm tracking-[0.18em] uppercase"
            >
              Commander cette cuvée
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Spec({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-[var(--terra)] mt-0.5">{icon}</span>
      <div>
        <p className="text-[0.65rem] tracking-[0.15em] uppercase text-foreground/40">
          {label}
        </p>
        <p className="text-sm text-foreground/85">{value}</p>
      </div>
    </div>
  );
}

function TastingRow({ step, text }: { step: string; text: string }) {
  return (
    <div className="flex gap-4">
      <span className="display text-lg text-[var(--terra)] shrink-0 w-14">
        {step}
      </span>
      <p className="text-sm text-foreground/75 leading-relaxed">{text}</p>
    </div>
  );
}
