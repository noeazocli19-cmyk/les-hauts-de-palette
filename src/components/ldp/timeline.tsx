"use client";

import { timeline } from "@/data/chateaux";
import { company } from "@/data/company";
import { Reveal } from "./reveal";

export function Timeline() {
  return (
    <section className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden">
      {/* Image de fond */}
      <div className="absolute inset-0 z-0">
        <img
          src="/ldp/histoire.jpg"
          alt="Vignobles Les Hauts de Palette"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[oklch(0.17_0.012_40)]/85" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <Reveal>
            <p className="eyebrow text-[var(--terra)] mb-4">Notre histoire</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display text-5xl sm:text-7xl text-cream leading-[1.02]">
              De 1859 à aujourd'hui
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-lg text-cream/60 max-w-2xl mx-auto leading-relaxed">
              Une famille, une passion, un terroir. De la Rhénanie à l'Algérie,
              puis à la Gironde — cinq générations au service du vin.
            </p>
          </Reveal>
        </div>

        {/* Timeline verticale */}
        <div className="relative">
          {/* Ligne centrale */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-cream/20 sm:-translate-x-1/2" />

          <div className="space-y-12 sm:space-y-16">
            {timeline.map((item, i) => (
              <Reveal key={item.year} delay={i * 0.05}>
                <div
                  className={`relative pl-12 sm:pl-0 sm:grid sm:grid-cols-2 sm:gap-12 ${
                    i % 2 === 0 ? "" : "sm:[direction:rtl]"
                  }`}
                >
                  {/* Point */}
                  <div className="absolute left-4 sm:left-1/2 top-1 -translate-x-1/2 z-10">
                    <span className="block w-3 h-3 rounded-full bg-[var(--terra)] ring-4 ring-[oklch(0.17_0.012_40)]" />
                  </div>

                  {/* Contenu */}
                  <div
                    className={`sm:[direction:ltr] ${
                      i % 2 === 0 ? "sm:text-right sm:pr-12" : "sm:col-start-2 sm:pl-12"
                    }`}
                  >
                    <span className="display text-5xl sm:text-6xl text-[var(--terra)] block mb-2">
                      {item.year}
                    </span>
                    <h3 className="display text-2xl text-cream mb-2">{item.title}</h3>
                    <p className="text-cream/60 leading-relaxed text-sm sm:text-base">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Famille */}
        <Reveal>
          <div className="mt-20 pt-12 border-t border-cream/15">
            <p className="eyebrow text-center text-cream/50 mb-8">La famille YUNG</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {company.family.map((member) => (
                <div key={member.name} className="text-center">
                  <h4 className="display text-xl text-cream mb-1">{member.name}</h4>
                  <p className="text-xs text-cream/50">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
