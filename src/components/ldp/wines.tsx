"use client";

import { useRef, useState, useMemo, type MouseEvent } from "react";
import {
  type Wine,
  type WineCategory,
  categoryAccent,
  wineCategories,
  coffretCarreDas,
} from "@/data/wines";
import { Reveal } from "./reveal";
import { ArrowUpRight, Heart, X, GitCompare, SlidersHorizontal } from "lucide-react";
import { useCellar } from "@/hooks/use-cellar";
import { useWines } from "@/hooks/use-wines";
import { openWineModal } from "./wine-modal";

type Filter = "Tout" | WineCategory;

const FILTERS: { key: Filter; label: string; dot?: string }[] = [
  { key: "Tout", label: "Tout" },
  { key: "Rouge", label: "Rouges", dot: categoryAccent.Rouge },
  { key: "Blanc", label: "Blancs", dot: categoryAccent.Blanc },
  { key: "Rosé", label: "Rosés", dot: categoryAccent["Rosé"] },
  { key: "Moelleux", label: "Moelleux", dot: categoryAccent.Moelleux },
  { key: "Crémant", label: "Crémant", dot: categoryAccent["Crémant"] },
];

function WineCard({
  wine,
  index,
  onCompare,
  compared,
}: {
  wine: Wine;
  index: number;
  onCompare: (id: string) => void;
  compared: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const accent = categoryAccent[wine.category];
  const { has, toggle } = useCellar();
  const fav = has(wine.id);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${
      -y * 4
    }deg) translateY(-6px)`;
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(900px) rotateY(0) rotateX(0) translateY(0)";
  };

  return (
    <Reveal delay={Math.min(index * 0.04, 0.4)}>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="tilt-card group relative h-full bg-card border border-border/60 overflow-hidden cursor-pointer"
        data-cursor="hover"
      >
        {/* Image — cliquable ouvre la fiche */}
        <div
          className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-[oklch(0.22_0.02_40)] to-[oklch(0.16_0.015_40)]"
          onClick={() => openWineModal(wine)}
        >
          <div
            className="absolute inset-0 opacity-60 group-hover:opacity-95 transition-opacity duration-700"
            style={{
              background: `radial-gradient(ellipse at 50% 55%, ${accent}40, transparent 65%)`,
            }}
          />
          <img
            src={wine.image}
            alt={`${wine.name} — ${wine.aoc}, Les Hauts de Palette`}
            className="absolute inset-0 w-full h-full object-contain p-7 transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <span className="absolute top-4 left-4 text-[0.65rem] tracking-[0.3em] uppercase text-foreground/40">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 text-[0.6rem] tracking-[0.2em] uppercase bg-foreground/85 text-background">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: accent }}
            />
            {wine.category}
          </span>

          {/* Bouton favori (cellier) */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggle(wine.id);
            }}
            className={`absolute bottom-4 left-4 w-9 h-9 flex items-center justify-center border transition-all ${
              fav
                ? "border-[var(--terra)] bg-[var(--terra)]/20 text-[var(--terra)]"
                : "border-white/30 bg-black/40 text-white/70 hover:text-white hover:border-white/60"
            }`}
            aria-label={fav ? "Retirer du cellier" : "Ajouter au cellier"}
          >
            <Heart className={`h-4 w-4 ${fav ? "fill-current" : ""}`} />
          </button>

          {/* Bouton comparer */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onCompare(wine.id);
            }}
            className={`absolute bottom-4 right-4 px-3 h-9 flex items-center gap-1.5 text-[0.6rem] tracking-[0.15em] uppercase border transition-all ${
              compared
                ? "border-[var(--terra)] bg-[var(--terra)]/20 text-[var(--terra)]"
                : "border-white/30 bg-black/40 text-white/70 hover:text-white hover:border-white/60"
            }`}
            aria-label="Comparer"
          >
            <GitCompare className="h-3.5 w-3.5" />
            {compared ? "Retirer" : "Comparer"}
          </button>
        </div>

        {/* Infos — cliquable ouvre la fiche */}
        <div
          className="p-5 sm:p-6 border-t border-border/60"
          onClick={() => openWineModal(wine)}
        >
          <p className="eyebrow text-[var(--terra)] mb-1.5">{wine.aoc}</p>
          <h3 className="display text-xl sm:text-2xl mb-2 leading-tight">
            {wine.name}
          </h3>
          <p className="text-sm text-foreground/65 leading-relaxed mb-4 line-clamp-2">
            {wine.description}
          </p>
          {wine.millesime && (
            <p className="text-[0.7rem] tracking-[0.12em] uppercase text-foreground/45 mb-3">
              Millésime {wine.millesime} · {wine.alcool}
            </p>
          )}
          <div className="flex items-center justify-between">
            <span className="text-lg text-foreground font-medium">
              {wine.price.toLocaleString("fr-FR", { minimumFractionDigits: 2 })}{" "}
              €
            </span>
            <span className="inline-flex items-center gap-1 text-xs tracking-[0.15em] uppercase text-foreground/60 group-hover:text-[var(--terra)] transition-colors">
              Fiche
              <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Wines() {
  const { wines } = useWines();
  const [filter, setFilter] = useState<Filter>("Tout");
  const [aoc, setAoc] = useState<string>("Tout");
  const [maxPrice, setMaxPrice] = useState<number>(15);
  const [showFilters, setShowFilters] = useState(false);
  const [compare, setCompare] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  // Liste unique des AOC présentes
  const aocList = useMemo(() => {
    const set = new Set(wines.map((w) => w.aoc));
    return ["Tout", ...Array.from(set).sort()];
  }, [wines]);

  const filtered = useMemo(() => {
    return wines.filter((w) => {
      if (filter !== "Tout" && w.category !== filter) return false;
      if (aoc !== "Tout" && w.aoc !== aoc) return false;
      if (w.price > maxPrice) return false;
      return true;
    });
  }, [wines, filter, aoc, maxPrice]);

  const count = filtered.length;

  const onCompare = (id: string) => {
    setCompare((cur) => {
      if (cur.includes(id)) return cur.filter((x) => x !== id);
      if (cur.length >= 4) return cur;
      return [...cur, id];
    });
  };

  const comparedWines = wines.filter((w) => compare.includes(w.id));

  return (
    <section id="vins" className="relative py-24 sm:py-32 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <Reveal>
              <p className="eyebrow text-[var(--terra)] mb-4">Nos vins</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-5xl sm:text-7xl leading-[1.02] max-w-2xl">
                Vingt-six cuvées,
                <br />
                <span className="text-foreground/40">cinq couleurs.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="text-foreground/65 max-w-sm leading-relaxed">
              Rouges, blancs, rosés, moelleux et crémant : chaque cuvée porte la
              signature d'un château et le savoir-faire d'une famille sur cinq
              générations.
            </p>
          </Reveal>
        </div>

        {/* Filtres par couleur */}
        <Reveal delay={0.15}>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-6">
            {FILTERS.map((f) => {
              const active = filter === f.key;
              const n =
                f.key === "Tout"
                  ? wines.length
                  : wines.filter((w) => w.category === f.key).length;
              return (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={[
                    "group inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs tracking-[0.16em] uppercase transition-all duration-300 border",
                    active
                      ? "border-[var(--terra)] bg-[var(--terra)]/10 text-foreground"
                      : "border-border/60 text-foreground/60 hover:text-foreground hover:border-foreground/40",
                  ].join(" ")}
                  data-cursor="hover"
                >
                  {f.dot && (
                    <span
                      className="h-2.5 w-2.5 rounded-full ring-1 ring-white/20"
                      style={{ backgroundColor: f.dot }}
                    />
                  )}
                  {f.label}
                  <span
                    className={[
                      "text-[0.6rem] tabular-nums",
                      active ? "text-[var(--terra)]" : "text-foreground/35",
                    ].join(" ")}
                  >
                    {n}
                  </span>
                </button>
              );
            })}

            {/* Bouton filtres avancés */}
            <button
              onClick={() => setShowFilters((s) => !s)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs tracking-[0.16em] uppercase border transition-all ${
                showFilters || aoc !== "Tout" || maxPrice < 15
                  ? "border-foreground/60 bg-foreground/5 text-foreground"
                  : "border-border/60 text-foreground/60 hover:text-foreground hover:border-foreground/40"
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filtres
            </button>
          </div>
        </Reveal>

        {/* Filtres avancés (AOC + prix) */}
        {showFilters && (
          <Reveal>
            <div className="grid sm:grid-cols-2 gap-6 mb-6 p-5 glass-panel">
              {/* AOC */}
              <div>
                <label className="eyebrow text-foreground/50 mb-3 block">
                  Appellation (AOC)
                </label>
                <select
                  value={aoc}
                  onChange={(e) => setAoc(e.target.value)}
                  className="w-full bg-background border border-border/60 px-4 py-3 text-sm text-foreground focus:border-[var(--terra)] outline-none"
                >
                  {aocList.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
              {/* Prix */}
              <div>
                <label className="eyebrow text-foreground/50 mb-3 flex items-center justify-between">
                  <span>Prix maximum</span>
                  <span className="text-[var(--terra)] tabular-nums">
                    {maxPrice.toLocaleString("fr-FR")} €
                  </span>
                </label>
                <input
                  type="range"
                  min={4}
                  max={15}
                  step={0.5}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[var(--terra)]"
                />
                <div className="flex justify-between text-[0.65rem] text-foreground/40 mt-1">
                  <span>4 €</span>
                  <span>15 €</span>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Compteur */}
        <Reveal>
          <p className="eyebrow text-foreground/50 mb-6">
            {count} cuvée{count > 1 ? "s" : ""} —{" "}
            {filter === "Tout"
              ? "collection complète"
              : `sélection ${filter.toLowerCase()}`}
            {aoc !== "Tout" && ` · ${aoc}`}
          </p>
        </Reveal>

        {/* Grille */}
        {count > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((wine, i) => (
              <WineCard
                key={wine.id}
                wine={wine}
                index={i}
                onCompare={onCompare}
                compared={compare.includes(wine.id)}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-foreground/50 mb-4">
              Aucune cuvée ne correspond à ces filtres.
            </p>
            <button
              onClick={() => {
                setFilter("Tout");
                setAoc("Tout");
                setMaxPrice(15);
              }}
              className="text-[var(--terra)] text-sm tracking-[0.15em] uppercase hover:underline"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}

        {/* Catégories visuelles */}
        <div className="mt-24">
          <Reveal>
            <p className="eyebrow text-center text-foreground/50 mb-8">
              Explorer par couleur
            </p>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {wineCategories.map((cat, i) => (
              <Reveal key={cat.name} delay={i * 0.06}>
                <button
                  onClick={() => {
                    setFilter(cat.category);
                    setShowFilters(false);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="group block relative w-full aspect-[3/4] overflow-hidden bg-[oklch(0.20_0.015_40)]"
                  data-cursor="hover"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-left text-white">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full mb-2 ring-1 ring-white/30"
                      style={{ backgroundColor: categoryAccent[cat.category] }}
                    />
                    <h3 className="display text-xl mb-1">{cat.name}</h3>
                    <p className="text-[0.7rem] text-white/65 line-clamp-2 mb-1">
                      {cat.desc}
                    </p>
                    <span className="text-[0.6rem] tracking-[0.2em] uppercase text-[var(--terra)]">
                      {cat.count} cuvée{cat.count > 1 ? "s" : ""}
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Coffret Carré d'As */}
        <Reveal>
          <div className="mt-24 relative overflow-hidden bg-[oklch(0.17_0.012_40)] text-cream">
            <div className="grid lg:grid-cols-2 items-center">
              <div className="p-8 sm:p-14 lg:p-16 order-2 lg:order-1">
                <p className="eyebrow text-[var(--terra)] mb-4">
                  Coffret signature
                </p>
                <h3 className="display text-4xl sm:text-6xl mb-4 leading-[1.02]">
                  {coffretCarreDas.name}
                </h3>
                <p className="text-lg text-cream/70 mb-6">
                  {coffretCarreDas.subtitle}
                </p>
                <p className="text-cream/60 leading-relaxed mb-6 max-w-md">
                  {coffretCarreDas.description}
                </p>
                <p className="text-[0.7rem] tracking-[0.16em] uppercase text-cream/45 mb-6">
                  {coffretCarreDas.blend}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {coffretCarreDas.terroirs.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 text-[0.65rem] tracking-[0.2em] uppercase border border-cream/30 text-cream/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-2xl text-cream font-medium">
                    {coffretCarreDas.price.toLocaleString("fr-FR")} €
                  </span>
                  <a
                    href="#contact"
                    className="btn-terra inline-flex items-center gap-2 px-7 py-3.5 text-sm tracking-[0.18em] uppercase"
                  >
                    Découvrir le coffret
                  </a>
                </div>
              </div>
              <div className="relative h-[50vh] lg:h-[70vh] order-1 lg:order-2 flex items-center justify-center bg-gradient-to-br from-[oklch(0.22_0.02_40)] to-[oklch(0.17_0.012_40)]">
                <div
                  className="absolute inset-0 opacity-50"
                  style={{
                    background:
                      "radial-gradient(ellipse at 60% 50%, rgba(235,103,50,0.25), transparent 60%)",
                  }}
                />
                <img
                  src={coffretCarreDas.image}
                  alt={`${coffretCarreDas.name} — 4 terroirs, Les Hauts de Palette`}
                  className="relative h-[42vh] lg:h-[58vh] w-auto object-contain drop-shadow-2xl"
                  style={{
                    filter: "drop-shadow(0 30px 50px rgba(0,0,0,0.5))",
                  }}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Barre comparateur (sticky) */}
      {compare.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 z-40 glass-nav-strong border-t border-border/60 px-5 sm:px-8 py-4">
          <div className="mx-auto max-w-7xl flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <GitCompare className="h-5 w-5 text-[var(--terra)]" />
              <span className="text-sm text-foreground/80">
                {compare.length} vin{compare.length > 1 ? "s" : ""} à comparer
                <span className="text-foreground/40"> (max 4)</span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCompare([])}
                className="text-xs tracking-[0.15em] uppercase text-foreground/60 hover:text-foreground"
              >
                Vider
              </button>
              <button
                onClick={() => setShowCompare(true)}
                disabled={compare.length < 2}
                className="btn-terra px-6 py-2.5 text-xs tracking-[0.16em] uppercase disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Comparer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal comparateur */}
      {showCompare && comparedWines.length >= 2 && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center p-4"
          style={{ background: "rgba(8,5,3,0.8)", backdropFilter: "blur(8px)" }}
          onClick={() => setShowCompare(false)}
        >
          <div
            className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto glass-panel-strong p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowCompare(false)}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-foreground/80 hover:bg-foreground text-background"
              aria-label="Fermer"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="display text-3xl mb-6">Comparateur</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <tbody>
                  <CompareRow label="" wines={comparedWines} render={(w) => (
                    <div className="relative h-40 flex items-center justify-center">
                      <div
                        className="absolute inset-0 opacity-50"
                        style={{ background: `radial-gradient(ellipse at 50% 50%, ${categoryAccent[w.category]}50, transparent 65%)` }}
                      />
                      <img src={w.image} alt={w.name} className="relative h-full w-auto object-contain" />
                    </div>
                  )} />
                  <CompareRow label="Cuvée" wines={comparedWines} render={(w) => <span className="display text-base">{w.name}</span>} />
                  <CompareRow label="Couleur" wines={comparedWines} render={(w) => (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: categoryAccent[w.category] }} />
                      {w.category}
                    </span>
                  )} />
                  <CompareRow label="Appellation" wines={comparedWines} render={(w) => w.aoc} />
                  <CompareRow label="Prix" wines={comparedWines} render={(w) => <strong>{w.price.toLocaleString("fr-FR")} €</strong>} highlight />
                  <CompareRow label="Millésime" wines={comparedWines} render={(w) => w.millesime ?? "—"} />
                  <CompareRow label="Degré" wines={comparedWines} render={(w) => w.alcool ?? "—"} />
                  <CompareRow label="Service" wines={comparedWines} render={(w) => w.temperature ?? "—"} />
                  <CompareRow label="Garde" wines={comparedWines} render={(w) => w.garde ?? "—"} />
                  <CompareRow label="Assemblage" wines={comparedWines} render={(w) => w.blend ?? "—"} />
                  <CompareRow label="Accords" wines={comparedWines} render={(w) => w.accords?.join(", ") ?? "—"} />
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function CompareRow({
  label,
  wines: ws,
  render,
  highlight,
}: {
  label: string;
  wines: Wine[];
  render: (w: Wine) => React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <tr className="border-b border-border/40">
      <td className="py-3 pr-4 text-[0.7rem] tracking-[0.15em] uppercase text-foreground/50 align-top whitespace-nowrap">
        {label}
      </td>
      {ws.map((w) => (
        <td
          key={w.id}
          className={`py-3 px-4 align-top ${highlight ? "text-[var(--terra)]" : "text-foreground/80"}`}
        >
          {render(w)}
        </td>
      ))}
    </tr>
  );
}
