"use client";

import { PageHeader } from "./page-header";
import { Contact } from "../contact";

/**
 * Page Contact — coordonnées, formulaire, réseaux.
 */
export function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Entrons en"
        highlight="conversation."
        description="Une question sur un vin, une commande, un projet professionnel ? Notre famille vous répond du lundi au vendredi, de 9h00 à 12h00 et de 13h30 à 17h00."
      />
      <Contact />
    </>
  );
}
