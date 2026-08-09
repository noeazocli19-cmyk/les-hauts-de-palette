// Seed : importe le catalogue authentique (26 cuvées + coffret) dans la base
// PostgreSQL (Neon). Idempotent — réexécutable sans doublons (upsert par slug).
//
// Usage (après `pnpm db:push` avec DATABASE_URL pointant vers Neon) :
//   pnpm db:seed

import { PrismaClient } from "@prisma/client";
// Import relatif (le seed tourne hors Next.js — pas d'alias @/)
import { wines, coffretCarreDas } from "../src/data/wines";

const db = new PrismaClient();

async function main() {
  console.log("🌱 Début du seed — Les Hauts de Palette\n");

  // 1. Les 26 cuvées
  let created = 0;
  let updated = 0;
  for (const w of wines) {
    const data = {
      slug: w.id,
      name: w.name,
      chateau: w.chateau,
      category: w.category,
      aoc: w.aoc,
      price: w.price,
      description: w.description,
      image: w.image,
      blend: w.blend || null,
      blendParts: null,
      millesime: w.millesime || null,
      alcool: w.alcool || null,
      temperature: w.temperature || null,
      garde: w.garde || null,
      degOeil: w.degustation?.oeil || null,
      degNez: w.degustation?.nez || null,
      degBouche: w.degustation?.bouche || null,
      accords: w.accords ?? [],
      featured: w.featured ?? false,
      isSeed: true,
    };
    const existing = await db.wine.findUnique({ where: { slug: w.id } });
    if (existing) {
      await db.wine.update({ where: { id: existing.id }, data });
      updated++;
    } else {
      await db.wine.create({ data });
      created++;
    }
  }

  // 2. Le coffret Carré d'As (produit phare)
  const coffretSlug = "coffret-carre-das";
  const coffretExisting = await db.wine.findUnique({ where: { slug: coffretSlug } });
  const coffretData = {
    slug: coffretSlug,
    name: coffretCarreDas.name,
    chateau: coffretCarreDas.name,
    category: "Rouge",
    aoc: "Assemblage 4 terroirs",
    price: coffretCarreDas.price,
    description: coffretCarreDas.description,
    image: coffretCarreDas.image,
    blend: coffretCarreDas.blend,
    blendParts: [
      { cepage: "Merlot", percent: 80 },
      { cepage: "Cabernet Sauvignon", percent: 20 },
    ],
    millesime: null,
    alcool: null,
    temperature: "16-18°C",
    garde: "À boire dans les 5 ans",
    degOeil: "Robe rouge profonde, reflets violacés.",
    degNez: "Nez fruité et épicé, notes de fruits noirs mûrs.",
    degBouche: "Bouche souple et ronde, tanins fondus, finale boisée.",
    accords: ["Viande rouge", "Fromages affinés", "Cuisine mijotée"],
    featured: true,
    isSeed: true,
  };
  if (coffretExisting) {
    await db.wine.update({ where: { id: coffretExisting.id }, data: coffretData });
    updated++;
  } else {
    await db.wine.create({ data: coffretData });
    created++;
  }

  console.log(`✅ ${created} vin(s) créé(s), ${updated} mis à jour.`);
  console.log(`   Total en base : ${await db.wine.count()}`);
  console.log("\n🌱 Seed terminé.");
}

main()
  .catch((e) => {
    console.error("❌ Erreur seed :", e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
