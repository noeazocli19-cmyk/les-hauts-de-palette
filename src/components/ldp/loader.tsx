"use client";

import { useEffect, useRef, useState } from "react";
import { company } from "@/data/company";

/**
 * Loader d'introduction cinématique.
 * Phase 1: fond sobre
 * Phase 2: logo apparaît
 * Phase 3: barre de progression
 * Phase 4: fondu vers le site
 */
export function Loader({ onComplete }: { onComplete?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 400 : 2200;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // ease-out quart
      const eased = 1 - Math.pow(1 - t, 4);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setExiting(true), 200);
        setTimeout(() => {
          onComplete?.();
          rootRef.current?.style.setProperty("display", "none");
        }, reduced ? 200 : 1100);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[oklch(0.17_0.012_40)] transition-all duration-1000"
      style={{
        opacity: exiting ? 0 : 1,
        transform: exiting ? "translateY(-2%)" : "translateY(0)",
        pointerEvents: exiting ? "none" : "auto",
      }}
      aria-hidden={exiting}
    >
      {/* Logo blanc centré */}
      <div
        className="relative flex flex-col items-center"
        style={{
          opacity: progress > 8 ? 1 : 0,
          transform: `translateY(${progress > 8 ? 0 : 12}px)`,
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}
      >
        <img
          src="/ldp/logo-blanc.svg"
          alt="Les Hauts de Palette"
          className="h-16 w-auto sm:h-20"
          style={{
            filter: "drop-shadow(0 4px 24px rgba(235,103,50,0.25))",
          }}
        />
        <p className="mt-4 text-[0.6rem] sm:text-xs tracking-[0.4em] uppercase text-white/50 font-body">
          Grands Vins de Bordeaux
        </p>
      </div>

      {/* Barre de progression */}
      <div className="absolute bottom-[18%] left-1/2 -translate-x-1/2 w-[min(240px,60vw)]">
        <div className="h-px w-full bg-white/15 overflow-hidden">
          <div
            className="h-full bg-[var(--terra)] loader-bar"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
        <div className="mt-3 flex justify-between text-[0.6rem] tracking-[0.3em] uppercase text-white/40 font-body">
          <span>Depuis 1859</span>
          <span>{progress}%</span>
        </div>
      </div>
    </div>
  );
}
