"use client";

import { useState } from "react";
import { chateaux, type Chateau } from "@/data/chateaux";
import { MapPin, Wine } from "lucide-react";
import { useRouter } from "./page-router";

/**
 * Carte interactive stylisée de la Gironde avec les 8 châteaux positionnés
 * par coordonnées GPS. Sans dépendance externe (SVG pur).
 */
export function WineMap() {
  const [active, setActive] = useState<Chateau | null>(null);
  const { navigate } = useRouter();

  // Bornes GPS de la zone Gironde concernée
  const minLat = 44.5;
  const maxLat = 44.72;
  const minLng = -0.42;
  const maxLng = -0.16;

  const project = (lat: number, lng: number) => {
    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    const y = (1 - (lat - minLat) / (maxLat - minLat)) * 100;
    return { x, y };
  };

  return (
    <section className="relative py-16 sm:py-20 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="eyebrow text-[var(--terra)] mb-3">Géographie du terroir</p>
          <h2 className="display text-4xl sm:text-5xl mb-4">
            Nos châteaux sur la carte
          </h2>
          <p className="text-foreground/60 max-w-lg mx-auto leading-relaxed">
            Huit propriétés entre Garonne et vignobles du Haut Benauge, dans le
            cœur du terroir bordelais. Cliquez sur un marqueur pour découvrir le
            domaine.
          </p>
        </div>

        {/* Carte SVG */}
        <div className="relative glass-panel overflow-hidden">
          <div
            className="relative w-full"
            style={{ aspectRatio: "16 / 10" }}
          >
            {/* Fond stylisé — dégradé terroir */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 40% 40%, oklch(0.18 0.025 40), oklch(0.12 0.015 40))",
              }}
            />

            {/* SVG avec la Garonne et les marqueurs */}
            <svg
              viewBox="0 0 100 62.5"
              className="absolute inset-0 w-full h-full"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Courbe de la Garonne */}
              <path
                d="M 55 0 Q 48 15 50 25 Q 52 35 46 45 Q 44 52 48 62.5"
                fill="none"
                stroke="oklch(0.45 0.08 220)"
                strokeWidth="1.8"
                opacity="0.5"
                strokeDasharray="1.5 1"
              />
              <text
                x="56"
                y="12"
                fill="oklch(0.55 0.06 220)"
                fontSize="2"
                opacity="0.7"
                style={{ fontStyle: "italic" }}
              >
                Garonne
              </text>

              {/* Villes de référence */}
              <text x="42" y="8" fill="oklch(0.6 0.02 40)" fontSize="1.8" opacity="0.5">
                Bordeaux
              </text>
              <circle cx="48" cy="6.5" r="0.6" fill="oklch(0.6 0.02 40)" opacity="0.5" />

              {/* Marqueurs des châteaux */}
              {chateaux.map((c) => {
                const { x, y } = project(c.lat, c.lng);
                const isActive = active?.id === c.id;
                return (
                  <g
                    key={c.id}
                    transform={`translate(${x} ${y})`}
                    className="cursor-pointer"
                    onClick={() => setActive(c)}
                    style={{ transition: "all 0.3s ease" }}
                  >
                    {/* Halo */}
                    <circle
                      r={isActive ? "3.5" : "2.5"}
                      fill="rgba(235,103,50,0.15)"
                      style={{ transition: "all 0.3s ease" }}
                    />
                    {/* Point */}
                    <circle
                      r={isActive ? "1.4" : "1.1"}
                      fill="#EB6732"
                      stroke="white"
                      strokeWidth="0.3"
                      style={{ transition: "all 0.3s ease" }}
                    />
                    {/* Label */}
                    <text
                      y={isActive ? "-3" : "-2"}
                      textAnchor="middle"
                      fill={isActive ? "#EB6732" : "oklch(0.85 0.01 40)"}
                      fontSize={isActive ? "2.2" : "1.8"}
                      style={{ transition: "all 0.3s ease", fontWeight: isActive ? 600 : 400 }}
                    >
                      {c.name.replace("Château ", "")}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Légende */}
            <div className="absolute bottom-3 left-4 flex items-center gap-2 text-[0.65rem] text-foreground/50">
              <span className="inline-block w-2 h-2 rounded-full bg-[var(--terra)] ring-1 ring-white/30" />
              Domaine Les Hauts de Palette
            </div>
            <div className="absolute bottom-3 right-4 text-[0.65rem] text-foreground/40">
              Entre-Dordogne &amp; Garonne
            </div>
          </div>
        </div>

        {/* Fiche du château actif */}
        {active && (
          <div className="mt-6 glass-panel-strong p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="eyebrow text-[var(--terra)] mb-1">{active.aoc}</p>
                <h3 className="display text-3xl mb-1">{active.name}</h3>
                <p className="text-sm text-foreground/60 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  {active.location}
                  {active.since && <span className="text-foreground/40">· depuis {active.since}</span>}
                </p>
              </div>
              <button
                onClick={() => setActive(null)}
                className="text-foreground/40 hover:text-foreground text-xs tracking-[0.15em] uppercase"
              >
                Fermer
              </button>
            </div>
            <p className="text-foreground/75 leading-relaxed mb-4">
              {active.description}
            </p>
            <div className="flex flex-wrap gap-3">
              {active.area && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-border/60 text-foreground/70">
                  <Wine className="h-3.5 w-3.5" />
                  {active.area}
                </span>
              )}
              {active.highlight && (
                <span className="px-3 py-1.5 text-xs border border-[var(--terra)]/40 text-[var(--terra)]">
                  {active.highlight}
                </span>
              )}
              {active.certified && (
                <span className="px-3 py-1.5 text-xs bg-green-900/30 border border-green-700/40 text-green-300">
                  {active.certified}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Liste compacte des châteaux (mobile-friendly) */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {chateaux.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setActive(c);
                document
                  .querySelector(".glass-panel")
                  ?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className={`text-left p-3 border transition-all ${
                active?.id === c.id
                  ? "border-[var(--terra)] bg-[var(--terra)]/5"
                  : "border-border/40 hover:border-foreground/40"
              }`}
            >
              <p className="text-xs font-medium text-foreground/90 leading-tight">
                {c.name.replace("Château ", "")}
              </p>
              <p className="text-[0.65rem] text-foreground/45 mt-1">{c.location}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
