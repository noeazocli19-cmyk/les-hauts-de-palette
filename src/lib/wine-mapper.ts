import type { Wine, WineCategory } from "@/data/wines";

/** Forme d'un vin tel que renvoyé par l'API /api/wines (modèle Prisma). */
export interface DbWine {
  id: string;
  slug: string;
  name: string;
  chateau: string;
  category: string;
  aoc: string;
  price: number;
  description: string;
  image: string;
  blend?: string | null;
  blendParts?: { cepage: string; percent: number }[] | null;
  millesime?: string | null;
  alcool?: string | null;
  temperature?: string | null;
  garde?: string | null;
  degOeil?: string | null;
  degNez?: string | null;
  degBouche?: string | null;
  accords?: string[];
  featured?: boolean;
  isSeed?: boolean;
}

/** Convertit un vin de la base (Prisma) vers le type Wine utilisé par l'UI. */
export function dbWineToWine(w: DbWine): Wine {
  const hasDeg = w.degOeil || w.degNez || w.degBouche;
  return {
    id: w.slug || w.id,
    name: w.name,
    chateau: w.chateau,
    category: w.category as WineCategory,
    aoc: w.aoc,
    price: w.price,
    description: w.description,
    image: w.image,
    featured: w.featured ?? false,
    blend: w.blend || undefined,
    millesime: w.millesime || undefined,
    alcool: w.alcool || undefined,
    temperature: w.temperature || undefined,
    garde: w.garde || undefined,
    degustation: hasDeg
      ? {
          oeil: w.degOeil || "",
          nez: w.degNez || "",
          bouche: w.degBouche || "",
        }
      : undefined,
    accords: w.accords,
  };
}
