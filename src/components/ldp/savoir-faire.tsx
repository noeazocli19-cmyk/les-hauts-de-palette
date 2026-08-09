"use client";

import { savoirFaire } from "@/data/chateaux";
import { Reveal } from "./reveal";

export function SavoirFaire() {
  return (
    <section
      id="savoir-faire"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <Reveal>
            <p className="eyebrow text-[var(--terra)] mb-4">Savoir-faire</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display text-5xl sm:text-7xl leading-[1.02]">
              De la terre
              <br />
              <span className="text-foreground/40">à la bouteille.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-lg text-foreground/65 leading-relaxed">
              Six étapes, six gestes, transmis et perfectionnés sur cinq générations.
              Chaque vin est le fruit d'un travail rigoureux, du cep jusqu'à votre table.
            </p>
          </Reveal>
        </div>

        {/* Étapes — grille éditoriale */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border/60">
          {savoirFaire.map((step, i) => (
            <Reveal key={step.num} delay={(i % 3) * 0.1}>
              <div
                className="group relative glass-panel p-8 sm:p-10 h-full transition-colors duration-500 hover:bg-[oklch(0.24_0.02_40_/_0.7)]"
                data-cursor="hover"
              >
                {/* Grand numéro en fond */}
                <span className="absolute top-6 right-6 display text-7xl text-foreground/5 group-hover:text-[var(--terra)]/15 transition-colors duration-500">
                  {step.num}
                </span>

                <div className="relative">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="h-px w-10 bg-[var(--terra)]" />
                    <span className="eyebrow text-[var(--terra)]">{step.num}</span>
                  </div>
                  <h3 className="display text-3xl mb-4 leading-tight">{step.title}</h3>
                  <p className="text-sm text-foreground/65 leading-relaxed">
                    {step.text}
                  </p>
                </div>

                {/* Bordure terra au hover */}
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-[var(--terra)] group-hover:w-full transition-all duration-700" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
