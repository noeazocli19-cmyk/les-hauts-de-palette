"use client";

import { Reveal } from "./reveal";
import { Leaf, Sprout, Recycle, Droplets } from "lucide-react";

const pillars = [
  {
    icon: Leaf,
    title: "Haute Valeur Environnementale",
    text: "Le Château Bourdon La Tour a obtenu la certification HVE en 2019, récompensant une démarche environnementale exigeante.",
  },
  {
    icon: Sprout,
    title: "Terroirs préservés",
    text: "De l'argilo-calcaire aux graves caillouteuses, chaque parcelle est travaillée dans le respect de son sol et de son exposition.",
  },
  {
    icon: Recycle,
    title: "Chai ultramoderne",
    text: "En 2014, un chai à la pointe de la technique a vu le jour aux portes de Cadillac, alliant tradition et performance.",
  },
  {
    icon: Droplets,
    title: "Vins récompensés",
    text: "Les efforts de Jean-Christophe et Rodolphe YUNG sont régulièrement couronnés de médailles d'or aux concours internationaux.",
  },
];

export function Environment() {
  return (
    <section className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src="/ldp/environnement.jpg"
                alt="Démarche environnementale des Hauts de Palette"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-cream">
                <p className="eyebrow text-[var(--terra)] mb-2">Certifié</p>
                <p className="display text-2xl">Haute Valeur Environnementale</p>
                <p className="text-sm text-cream/70 mt-1">Château Bourdon La Tour · 2019</p>
              </div>
            </div>
          </Reveal>

          {/* Texte */}
          <div>
            <Reveal>
              <p className="eyebrow text-[var(--terra)] mb-4">Démarche environnementale</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-4xl sm:text-6xl leading-[1.04] mb-6">
                Respecter la terre
                <br />
                <span className="text-foreground/40">qui nous nourrit.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-foreground/65 leading-relaxed mb-10">
                Depuis cinq générations, la famille YUNG cultive ses vignes avec la
                conviction qu'un grand vin ne peut naître que d'un terroir vivant.
                Cette exigence se traduit par des certifications, des investissements
                et des pratiques au quotidien.
              </p>
            </Reveal>

            <div className="grid sm:grid-cols-2 gap-6">
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={0.3 + i * 0.1}>
                  <div className="group">
                    <p.icon className="h-7 w-7 text-[var(--terra)] mb-3" strokeWidth={1.5} />
                    <h3 className="display text-lg mb-1.5 leading-tight">{p.title}</h3>
                    <p className="text-xs text-foreground/60 leading-relaxed">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
