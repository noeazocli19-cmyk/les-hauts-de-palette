"use client";

import { useState } from "react";
import { chateaux } from "@/data/chateaux";
import { company } from "@/data/company";
import { Reveal } from "./reveal";
import { MapPin, Award, Leaf, Plus } from "lucide-react";

export function Chateaux() {
  const [active, setActive] = useState(0);
  const current = chateaux[active];

  return (
    <section
      id="chateaux"
      className="relative py-24 sm:py-32 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 max-w-3xl">
          <Reveal>
            <p className="eyebrow text-[var(--terra)] mb-4">Les châteaux</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display text-5xl sm:text-7xl leading-[1.02]">
              Huit propriétés,
              <br />
              <span className="text-foreground/40">un seul terroir.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-lg text-foreground/65 leading-relaxed">
              Nous tenons à produire des vins d'exception au sein de nos 8 propriétés,
              situées au cœur du terroir Bordelais, propice à la culture de la vigne.
              Jean-Christophe et Rodolphe YUNG y contribuent avec passion et savoir-faire.
            </p>
          </Reveal>
        </div>

        {/* Layout : liste à gauche + détail à droite */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Liste */}
          <div className="lg:col-span-5">
            <div className="space-y-1 max-h-[60vh] lg:max-h-[70vh] overflow-y-auto scroll-area-fancy pr-2">
              {chateaux.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => setActive(i)}
                  className={`w-full text-left group flex items-center justify-between py-5 px-4 border-b border-border/60 transition-all duration-400 ${
                    active === i
                      ? "bg-card pl-6"
                      : "hover:bg-card/50 hover:pl-6"
                  }`}
                  data-cursor="hover"
                >
                  <div>
                    <span
                      className={`block text-[0.65rem] tracking-[0.3em] uppercase mb-1 transition-colors ${
                        active === i ? "text-[var(--terra)]" : "text-foreground/40"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3
                      className={`display text-2xl sm:text-3xl leading-tight transition-colors ${
                        active === i ? "text-foreground" : "text-foreground/55 group-hover:text-foreground/80"
                      }`}
                    >
                      {c.name}
                    </h3>
                    <span className="text-xs text-foreground/45 mt-1 block">
                      {c.aoc} · {c.location}
                    </span>
                  </div>
                  <Plus
                    className={`h-4 w-4 shrink-0 transition-all duration-400 ${
                      active === i
                        ? "text-[var(--terra)] rotate-45"
                        : "text-foreground/30"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Détail */}
          <div className="lg:col-span-7 lg:sticky lg:top-28 self-start">
            <Reveal key={current.id}>
              <div className="bg-card p-8 sm:p-10 lg:p-12 border border-border/60 min-h-[50vh]">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <p className="eyebrow text-[var(--terra)] mb-3">{current.aoc}</p>
                    <h3 className="display text-4xl sm:text-5xl leading-[1.02]">
                      {current.name}
                    </h3>
                  </div>
                  <span className="display text-6xl text-foreground/10">
                    {String(active + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-wrap gap-x-6 gap-y-2 mb-8 text-sm text-foreground/60">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[var(--terra)]" />
                    {current.location}
                  </span>
                  {current.area && (
                    <span className="inline-flex items-center gap-1.5">
                      <Plus className="h-3.5 w-3.5 text-[var(--terra)]" />
                      {current.area}
                    </span>
                  )}
                  {current.certified && (
                    <span className="inline-flex items-center gap-1.5">
                      <Leaf className="h-3.5 w-3.5 text-[var(--terra)]" />
                      {current.certified}
                    </span>
                  )}
                </div>

                <p className="text-base sm:text-lg text-foreground/75 leading-relaxed mb-8">
                  {current.description}
                </p>

                {current.highlight && (
                  <div className="flex items-center gap-3 pt-6 border-t border-border/60">
                    <Award className="h-5 w-5 text-[var(--terra)] shrink-0" />
                    <span className="text-sm tracking-wide text-foreground/70 font-medium">
                      {current.highlight}
                    </span>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
