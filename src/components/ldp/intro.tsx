"use client";

import { company } from "@/data/company";
import { Reveal } from "./reveal";

export function Intro() {
  return (
    <section
      id="maison"
      className="relative py-24 sm:py-36 px-5 sm:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <p className="eyebrow text-[var(--terra)] mb-8">La Maison</p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="display text-5xl sm:text-7xl lg:text-8xl leading-[1.02] mb-10">
            Des matières.
            <br />
            <span className="text-foreground/40">Des terroirs.</span>
            <br />
            Des histoires.
          </h2>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mx-auto max-w-2xl">
            <p className="text-lg sm:text-xl text-foreground/70 leading-relaxed font-body">
              {company.description}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-12 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-foreground/30" />
            <a
              href="#chateaux"
              className="link-underline text-sm tracking-[0.2em] uppercase text-foreground/80 hover:text-[var(--terra)] transition-colors"
            >
              Nos 8 châteaux
            </a>
            <span className="h-px w-12 bg-foreground/30" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
