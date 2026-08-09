"use client";

import { PageHeader } from "./page-header";
import { Timeline } from "../timeline";
import { SavoirFaire } from "../savoir-faire";
import { Environment } from "../environment";
import { company } from "@/data/company";

/**
 * Page La Maison — histoire, famille, savoir-faire, démarche environnementale.
 */
export function MaisonPage() {
  return (
    <>
      <PageHeader
        eyebrow="La Maison"
        title="Cinq générations"
        highlight="de passion."
        description={company.description}
      />
      <Timeline />
      <SavoirFaire />
      <Environment />
    </>
  );
}
