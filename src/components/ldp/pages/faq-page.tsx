"use client";

import { PageHeader } from "./page-header";
import { Reveal } from "../reveal";
import { useRouter } from "../page-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, Phone, Mail } from "lucide-react";
import { company } from "@/data/company";

/* ── Tarifs de livraison authentiques ── */
const SHIPPING_RATES: { range: string; price: string; highlight?: boolean }[] =
  [
    { range: "1 à 6 bouteilles", price: "27 €" },
    { range: "7 à 12 bouteilles", price: "42 €" },
    { range: "13 à 18 bouteilles", price: "54 €" },
    { range: "19 à 24 bouteilles", price: "60 €" },
    { range: "25 à 36 bouteilles", price: "65 €" },
    { range: "37 à 42 bouteilles", price: "60 €" },
    { range: "43 à 54 bouteilles", price: "55 €" },
    { range: "55 à 66 bouteilles", price: "50 €" },
    { range: "67 à 71 bouteilles", price: "45 €" },
    { range: "Dès 72 bouteilles", price: "Gratuit", highlight: true },
  ];

interface FaqItem {
  q: string;
  a: React.ReactNode;
}

const FAQ_SECTIONS: { category: string; items: FaqItem[] }[] = [
  {
    category: "Livraison",
    items: [
      {
        q: "Quels sont les tarifs de livraison ?",
        a: (
          <div className="space-y-4">
            <p>
              Nos tarifs sont dégressifs selon le nombre de bouteilles
              commandées. La livraison est <strong>offerte dès 12 cartons</strong>{" "}
              (soit 72 bouteilles).
            </p>
            <div className="overflow-hidden rounded-lg border border-foreground/10">
              <table className="w-full text-sm">
                <thead className="bg-foreground/5 text-foreground/70">
                  <tr>
                    <th className="px-4 py-2.5 text-left font-medium">
                      Quantité
                    </th>
                    <th className="px-4 py-2.5 text-right font-medium">
                      Tarif
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-foreground/10">
                  {SHIPPING_RATES.map((row) => (
                    <tr
                      key={row.range}
                      className={
                        row.highlight
                          ? "bg-[var(--terra)]/10 text-[var(--terra)]"
                          : ""
                      }
                    >
                      <td className="px-4 py-2.5">{row.range}</td>
                      <td className="px-4 py-2.5 text-right font-medium">
                        {row.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
      {
        q: "Quelles sont vos zones de livraison ?",
        a: "Nous livrons exclusivement en France Métropolitaine. Pour toute demande hors de ce périmètre, contactez notre équipe.",
      },
      {
        q: "Quels sont les délais de livraison ?",
        a: "Les expéditions ont lieu du lundi au vendredi, hors week-ends et jours fériés. Un e-mail de confirmation vous est envoyé à l'expédition de votre commande.",
      },
      {
        q: "Que se passe-t-il en cas d'absence lors de la livraison ?",
        a: "En votre absence, le transporteur laisse un avis de passage afin de reprogrammer la livraison à votre convenance.",
      },
    ],
  },
  {
    category: "Retours",
    items: [
      {
        q: "Quelle est votre politique de retours ?",
        a: "Seules les commandes présentant un vice ou une non-conformité peuvent faire l'objet d'un retour. Toute demande doit être formulée via notre formulaire de contact, en précisant la référence de commande.",
      },
      {
        q: "Qui prend en charge les frais de retour ?",
        a: (
          <>
            Les frais de retour sont à la charge du client. Les retours sont à
            adresser à :{" "}
            <span className="text-cream">
              Les Hauts de Palette, 4 bis Chemin de Palette, 33410 Béguey
            </span>
            .
          </>
        ),
      },
    ],
  },
  {
    category: "Commandes",
    items: [
      {
        q: "Comment passer commande sur le site ?",
        a: (
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Ajoutez les cuvées souhaitées à votre panier.</li>
            <li>
              Cliquez sur « Passer à la commande » puis créez votre compte.
            </li>
            <li>Renseignez vos coordonnées de facturation et de livraison.</li>
            <li>Choisissez votre mode de livraison et de paiement.</li>
            <li>
              Accédez à la page de paiement sécurisé <strong>Up2Pay</strong>{" "}
              (Crédit Agricole) pour finaliser.
            </li>
          </ol>
        ),
      },
      {
        q: "Puis-je modifier une commande après validation ?",
        a: (
          <>
            Nous contacter le plus rapidement possible via le formulaire de
            contact ou au{" "}
            <a
              href={`tel:${company.phoneHref}`}
              className="text-[var(--terra)] hover:underline"
            >
              {company.phone}
            </a>
            . Tant que la commande n'est pas expédiée, une modification reste
            possible.
          </>
        ),
      },
    ],
  },
  {
    category: "Paiements",
    items: [
      {
        q: "Quels moyens de paiement acceptez-vous ?",
        a: "Nous acceptons les cartes Visa, Mastercard et American Express. L'ensemble des paiements est sécurisé via la plateforme Up2Pay du Crédit Agricole.",
      },
    ],
  },
  {
    category: "Produits",
    items: [
      {
        q: "Les millésimes peuvent-ils différer de ceux affichés ?",
        a: "Les millésimes peuvent varier selon les arrivages. Pour connaître le millésime courant d'une cuvée, n'hésitez pas à nous contacter avant validation de votre commande.",
      },
    ],
  },
];

/**
 * Page FAQ / Aide — questions fréquentes authentiques.
 */
export function FaqPage() {
  const { navigate } = useRouter();

  return (
    <>
      <PageHeader
        eyebrow="Aide & FAQ"
        title="Questions,"
        highlight="réponses."
        description="Tout ce qu'il faut savoir sur vos commandes, la livraison, les retours et nos vins. Une question reste sans réponse ? Notre famille vous répond directement."
      />

      <section className="px-5 sm:px-8 pb-24">
        <div className="mx-auto max-w-4xl space-y-14">
          {FAQ_SECTIONS.map((section, sIdx) => (
            <Reveal key={section.category} delay={sIdx * 0.05}>
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-8 bg-[var(--terra)]" />
                  <h2 className="eyebrow text-[var(--terra)]">
                    {section.category}
                  </h2>
                </div>
                <div className="glass-panel rounded-2xl px-5 sm:px-8">
                  <Accordion type="single" collapsible className="w-full">
                    {section.items.map((item, iIdx) => (
                      <AccordionItem
                        key={item.q}
                        value={`item-${sIdx}-${iIdx}`}
                        className="border-foreground/10"
                      >
                        <AccordionTrigger className="text-base sm:text-lg font-heading text-cream hover:no-underline">
                          {item.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-sm sm:text-base text-foreground/70 leading-relaxed">
                          {item.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </div>
            </Reveal>
          ))}

          {/* CTA contact */}
          <Reveal delay={0.1}>
            <div className="glass-panel-strong rounded-2xl p-8 sm:p-10 text-center">
              <p className="eyebrow text-[var(--terra)] mb-4">
                Vous n'avez pas trouvé votre réponse ?
              </p>
              <h3 className="display text-2xl sm:text-3xl text-cream mb-6">
                Contactez notre équipe
              </h3>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => navigate("contact")}
                  className="btn-terra inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
                >
                  Écrire au domaine
                  <ArrowRight className="size-4" />
                </button>
                <a
                  href={`tel:${company.phoneHref}`}
                  className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-6 py-3 text-sm text-foreground/80 transition-colors hover:border-[var(--terra)] hover:text-cream"
                >
                  <Phone className="size-4" />
                  {company.phone}
                </a>
                <a
                  href={`mailto:${company.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-6 py-3 text-sm text-foreground/80 transition-colors hover:border-[var(--terra)] hover:text-cream"
                >
                  <Mail className="size-4" />
                  {company.email}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
