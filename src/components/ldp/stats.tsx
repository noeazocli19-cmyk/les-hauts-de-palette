"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/data/company";
import { Reveal } from "./reveal";

function Counter({
  value,
  suffix = "",
  duration = 2000,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (reduced) {
            setDisplay(value);
            obs.unobserve(entry.target);
            return;
          }
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setDisplay(Math.round(eased * value));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString("fr-FR")}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative py-20 sm:py-28 px-5 sm:px-8 bg-[oklch(0.17_0.012_40)] text-cream overflow-hidden">
      {/* Halo terra */}
      <div
        className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(235,103,50,0.08) 0%, transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <p className="eyebrow text-[var(--terra)] text-center mb-4">
            Une dimension familiale
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="display text-3xl sm:text-5xl text-center text-cream/90 mb-14 max-w-2xl mx-auto">
            Cinq générations au service du vignoble bordelais
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-y-12 gap-x-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="text-center">
              <div
                className="display text-5xl sm:text-6xl text-[var(--terra)] mb-2"
                style={{ fontWeight: 500, fontVariantNumeric: "lining-nums tabular-nums" }}
              >
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="text-xs sm:text-sm tracking-wide text-cream/60 font-body">
                {s.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
