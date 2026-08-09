"use client";

import { PageHeader } from "./page-header";
import { Wines } from "../wines";

/**
 * Page Vins — toute la collection, catégories, coffret signature.
 */
export function VinsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Nos vins"
        title="Vingt-six cuvées,"
        highlight="cinq couleurs."
        description="Rouges, blancs, rosés, moelleux et crémant : chaque cuvée porte la signature d'un château et le savoir-faire d'une famille sur cinq générations. Filtrez par couleur pour explorer l'ensemble de notre collection, de nos appellations les plus accessibles à nos terroirs les plus rares."
      />
      <Wines />
    </>
  );
}
