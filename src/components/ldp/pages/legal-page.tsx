"use client";

import { PageHeader } from "./page-header";
import { Reveal } from "../reveal";
import { ShieldCheck, AlertTriangle } from "lucide-react";

interface LegalRow {
  label: string;
  value: string;
}

const EDITOR_ROWS: LegalRow[] = [
  { label: "Éditeur du site", value: "LES HAUTS DE PALETTE SARL (HDP)" },
  { label: "Forme juridique", value: "Société à responsabilité limitée (SARL)" },
  {
    label: "Siège social",
    value: "4 bis Chemin de Palette, 33410 Béguey, France",
  },
  { label: "SIREN", value: "421 581 778" },
  { label: "SIRET", value: "421 581 778 00014" },
  { label: "Code NAF", value: "4634 Z" },
  { label: "N° CNUF", value: "76008734" },
  { label: "Capital social", value: "300 000 euros" },
  {
    label: "Téléphone",
    value: "05 56 62 94 85",
  },
  {
    label: "E-mail",
    value: "contact@leshautsdepalette.com",
  },
  {
    label: "Directeur de publication",
    value: "Jean-Christophe YUNG",
  },
];

const HOST_ROWS: LegalRow[] = [
  {
    label: "Hébergeur",
    value:
      "Site hébergé par un prestataire d'hébergement professionnel assurant la disponibilité et la sécurité du service.",
  },
  {
    label: "Localisation des serveurs",
    value: "Union européenne (France métropolitaine)",
  },
];

/**
 * Page Mentions Légales — informations légales authentiques.
 */
export function LegalPage() {
  return (
    <>
      <PageHeader
        eyebrow="Mentions légales"
        title="Mentions"
        highlight="légales."
        description="Conformément aux dispositions légales en vigueur, voici les informations relatives à l'éditeur et à l'hébergement du site leshautsdepalette.com."
      />

      <section className="px-5 sm:px-8 pb-24">
        <div className="mx-auto max-w-4xl space-y-10">
          {/* Éditeur */}
          <Reveal>
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <ShieldCheck className="size-5 text-[var(--terra)]" />
                <h2 className="eyebrow text-[var(--terra)]">
                  Éditeur du site
                </h2>
              </div>
              <dl className="divide-y divide-foreground/10">
                {EDITOR_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[220px_1fr] sm:gap-4"
                  >
                    <dt className="text-sm text-foreground/50">{row.label}</dt>
                    <dd className="text-sm sm:text-base text-cream">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Hébergeur */}
          <Reveal delay={0.05}>
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[var(--terra)]" />
                <h2 className="eyebrow text-[var(--terra)]">Hébergement</h2>
              </div>
              <dl className="divide-y divide-foreground/10">
                {HOST_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[220px_1fr] sm:gap-4"
                  >
                    <dt className="text-sm text-foreground/50">{row.label}</dt>
                    <dd className="text-sm sm:text-base text-foreground/80 leading-relaxed">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Propriété intellectuelle */}
          <Reveal delay={0.1}>
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[var(--terra)]" />
                <h2 className="eyebrow text-[var(--terra)]">
                  Propriété intellectuelle
                </h2>
              </div>
              <p className="text-sm sm:text-base text-foreground/75 leading-relaxed">
                L'ensemble des contenus présents sur ce site (textes,
                photographies, logos, marques, vidéos, mises en page, design)
                est la propriété exclusive de{" "}
                <span className="text-cream">Les Hauts de Palette</span>, sauf
                mention contraire. Toute reproduction, représentation,
                modification, publication, transmission, totale ou partielle,
                sans autorisation écrite préalable, est interdite et pourra
                faire l'objet de poursuites judiciaires.
              </p>
            </div>
          </Reveal>

          {/* Responsabilité */}
          <Reveal delay={0.15}>
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[var(--terra)]" />
                <h2 className="eyebrow text-[var(--terra)]">Responsabilité</h2>
              </div>
              <p className="text-sm sm:text-base text-foreground/75 leading-relaxed">
                Les informations diffusées sur ce site sont présentées à titre
                indicatif et général sans valeur contractuelle. Malgré le soin
                apporté à leur rédaction, Les Hauts de Palette ne sauraient être
                tenues responsables des erreurs, omissions ou indisponibilités
                temporaires du site.
              </p>
            </div>
          </Reveal>

          {/* Avertissement alcool */}
          <Reveal delay={0.2}>
            <div className="rounded-2xl border border-[var(--terra)]/30 bg-[var(--terra)]/8 p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-3">
                <AlertTriangle className="size-5 text-[var(--terra)]" />
                <h2 className="eyebrow text-[var(--terra)]">
                  Avertissement — Alcool
                </h2>
              </div>
              <p className="text-sm sm:text-base text-cream leading-relaxed">
                L'abus d'alcool est dangereux pour la santé, à consommer avec
                modération. La vente d'alcool est interdite aux mineurs (moins de
                18 ans). En commandant sur ce site, vous certifiez être majeur.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
