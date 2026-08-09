"use client";

import { PageHeader } from "./page-header";
import { Reveal } from "../reveal";
import { useRouter } from "../page-router";
import { ArrowRight } from "lucide-react";

interface Article {
  number: string;
  title: string;
  body: React.ReactNode;
}

const ARTICLES: Article[] = [
  {
    number: "1",
    title: "Principes Généraux",
    body: (
      <p>
        Les présentes Conditions Générales de Vente régissent l'ensemble des
        ventes de produits réalisées par <strong>Les Hauts de Palette</strong>{" "}
        sur le site leshautsdepalette.com. Toute commande implique l'acceptation
        pleine et entière des présentes conditions par l'acheteur. Les Hauts de
        Palette se réservent le droit de modifier les présentes CGV à tout
        moment, la version applicable étant celle en vigueur à la date de la
        commande.
      </p>
    ),
  },
  {
    number: "2",
    title: "Droit applicable — Juridiction compétente",
    body: (
      <p>
        Les présentes CGV sont soumises au <strong>droit français</strong>. En
        cas de litige et à défaut de résolution amiable, les tribunaux
        français seront seuls compétents, le{" "}
        <strong>Tribunal de commerce</strong> étant juridiction d'attribution.
      </p>
    ),
  },
  {
    number: "3",
    title: "Commandes",
    body: (
      <p>
        La commande est validée après création du compte, saisie des
        coordonnées de facturation et de livraison, choix du mode de livraison
        et de paiement, et confirmation sur la page de paiement sécurisé. Les
        Hauts de Palette se réservent le droit de refuser ou d'annuler toute
        commande en cas de litige ou de défaut de paiement.
      </p>
    ),
  },
  {
    number: "4",
    title: "Tarifs",
    body: (
      <p>
        Les prix sont indiqués en euros, toutes taxes comprises (TTC). Les
        frais de livraison sont calculés selon le barème en vigueur et
        s'ajoutent au montant de la commande sauf en cas de livraison offerte
        (dès 12 cartons). Les Hauts de Palette se réservent le droit de
        modifier leurs prix à tout moment, le prix applicable étant celui en
        vigueur au jour de la commande.
      </p>
    ),
  },
  {
    number: "5",
    title: "Livraison",
    body: (
      <p>
        Les livraisons sont effectuées exclusivement en{" "}
        <strong>France Métropolitaine</strong>, du lundi au vendredi hors
        week-ends et jours fériés. Un e-mail de confirmation est envoyé à
        l'expédition. En cas d'absence, un avis de passage est déposé par le
        transporteur pour reprogrammer la livraison. Les délais indiqués sont
        donnés à titre indicatif.
      </p>
    ),
  },
  {
    number: "6",
    title: "Paiement",
    body: (
      <p>
        Le paiement s'effectue en ligne, de manière sécurisée, via la
        plateforme <strong>Up2Pay</strong> (Crédit Agricole). Les cartes
        acceptées sont <strong>Visa</strong>, <strong>Mastercard</strong> et{" "}
        <strong>American Express</strong>. Le débit de la carte est réalisé à
        la validation de la commande.
      </p>
    ),
  },
  {
    number: "7",
    title: "Réclamations",
    body: (
      <p>
        Seules les commandes présentant un <strong>vice</strong> ou une{" "}
        <strong>non-conformité</strong> peuvent faire l'objet d'une réclamation
        ou d'un retour. Toute demande doit être formulée via le formulaire de
        contact, en précisant la référence de commande. Les frais de retour
        sont à la charge du client.
      </p>
    ),
  },
  {
    number: "8",
    title: "Propriété intellectuelle",
    body: (
      <p>
        L'ensemble des contenus du site (textes, visuels, photographies,
        logos, marques) reste la propriété exclusive de Les Hauts de Palette.
        Toute reproduction ou représentation, totale ou partielle, sans
        autorisation écrite préalable, est interdite.
      </p>
    ),
  },
];

/**
 * Page Conditions Générales de Vente — applicables au 1er janvier 2023.
 */
export function CgvPage() {
  const { navigate } = useRouter();

  return (
    <>
      <PageHeader
        eyebrow="CGV"
        title="Conditions"
        highlight="de vente."
        description="Conditions Générales de Vente applicables au 1er janvier 2023. Elles régissent l'ensemble des ventes réalisées par Les Hauts de Palette sur le site leshautsdepalette.com."
      />

      <section className="px-5 sm:px-8 pb-20">
        <div className="mx-auto max-w-4xl">
          {/* Introduction */}
          <Reveal>
            <div className="glass-panel rounded-2xl p-6 sm:p-8 mb-10">
              <p className="text-sm sm:text-base text-foreground/75 leading-relaxed">
                Les présentes Conditions Générales de Vente ont pour objet de
                définir les droits et obligations des parties dans le cadre de
                la vente en ligne de vins et spiritueux proposés par Les Hauts
                de Palette sur son site internet.
              </p>
            </div>
          </Reveal>

          {/* Articles */}
          <div className="space-y-4">
            {ARTICLES.map((article, i) => (
              <Reveal key={article.number} delay={i * 0.04}>
                <article className="glass-panel rounded-2xl p-6 sm:p-8 transition-colors hover:border-[var(--terra)]/30">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-6">
                    <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-1 sm:w-32 sm:shrink-0">
                      <span className="display text-3xl text-[var(--terra)]">
                        {article.number}
                      </span>
                      <span className="eyebrow text-foreground/40">
                        Article
                      </span>
                    </div>
                    <div className="flex-1">
                      <h2 className="font-heading text-xl sm:text-2xl text-cream mb-3">
                        {article.title}
                      </h2>
                      <div className="text-sm sm:text-base text-foreground/70 leading-relaxed [&_strong]:text-cream [&_strong]:font-medium">
                        {article.body}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA contact */}
      <section className="px-5 sm:px-8 pb-24">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="glass-panel-strong rounded-2xl p-8 sm:p-10 text-center">
              <p className="eyebrow text-[var(--terra)] mb-4">
                Une question sur nos CGV ?
              </p>
              <h3 className="display text-2xl sm:text-3xl text-cream mb-6">
                Contactez le domaine
              </h3>
              <button
                onClick={() => navigate("contact")}
                className="btn-terra inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
              >
                Nous écrire
                <ArrowRight className="size-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
