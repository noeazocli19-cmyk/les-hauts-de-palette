"use client";

import { PageHeader } from "./page-header";
import { Chateaux } from "../chateaux";
import { WineMap } from "../wine-map";

/**
 * Page Châteaux — les huit propriétés interactives + carte interactive.
 */
export function ChateauxPage() {
  return (
    <>
      <PageHeader
        eyebrow="Les châteaux"
        title="Huit propriétés,"
        highlight="un seul terroir."
        description="Nous tenons à produire des vins d'exception au sein de nos 8 propriétés, situées au cœur du terroir Bordelais, propice à la culture de la vigne. Jean-Christophe et Rodolphe YUNG y contribuent avec passion et savoir-faire."
      />
      <WineMap />
      <Chateaux />
    </>
  );
}
