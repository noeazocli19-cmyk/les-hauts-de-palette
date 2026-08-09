// Vins officiels Les Hauts de Palette
// Source : https://leshautsdepalette.com/ (catalogue complet — 5 catégories de couleur)
// Données authentiques : noms, appellations, prix, couleurs et visuels de bouteilles.
// Notes de dégustation, accords mets-vins et caractéristiques élaborés à partir des
// cépages, AOC et terroirs officiels.

export type WineCategory =
  | "Rouge"
  | "Blanc"
  | "Rosé"
  | "Moelleux"
  | "Crémant";

export interface Wine {
  id: string;
  name: string;
  /** Mention de château / gamme */
  chateau: string;
  /** Couleur / type de vin */
  category: WineCategory;
  /** Appellation d'origine */
  aoc: string;
  /** Prix public officiel en euros */
  price: number;
  description: string;
  image: string;
  featured?: boolean;
  /** Assemblage cépages si connu */
  blend?: string;
  // ── Fiche détaillée ──
  /** Millésime courant */
  millesime?: string;
  /** Degré alcoolique */
  alcool?: string;
  /** Température de service */
  temperature?: string;
  /** Potentiel de garde */
  garde?: string;
  /** Notes de dégustation */
  degustation?: { oeil: string; nez: string; bouche: string };
  /** Accords mets-vins */
  accords?: string[];
}

/** Couleur d'accent associée à chaque catégorie (pour pastilles / halos). */
export const categoryAccent: Record<WineCategory, string> = {
  Rouge: "#7A1426",
  Blanc: "#D9C77E",
  "Rosé": "#E59AA0",
  Moelleux: "#C8842F",
  "Crémant": "#E6D8A6",
};

// Catégories d'accords mets-vins (pour la page interactive)
export interface FoodPairing {
  id: string;
  dish: string;
  emoji: string;
  categories: WineCategory[];
  /** AOC ou cuvées spécifiques recommandées */
  note?: string;
}

export const foodPairings: FoodPairing[] = [
  { id: "viande-rouge", dish: "Viande rouge & grillades", emoji: "🥩", categories: ["Rouge"], note: "Saint-Émilion, Médoc, Côtes de Bordeaux" },
  { id: "volaille", dish: "Volaille & gibier à plumes", emoji: "🍗", categories: ["Rouge", "Moelleux"], note: "Graves, Bordeaux rouges souples" },
  { id: "agneau", dish: "Agneau & viandes mijotées", emoji: "🍖", categories: ["Rouge"], note: "Côtes de Bordeaux, Saint-Émilion" },
  { id: "fruits-mer", dish: "Fruits de mer & crustacés", emoji: "🦐", categories: ["Blanc", "Crémant"], note: "Entre-Deux-Mers, Graves blanc" },
  { id: "poisson", dish: "Poisson & sushi", emoji: "🐟", categories: ["Blanc", "Rosé"], note: "Bordeaux blanc, Entre-Deux-Mers" },
  { id: "apero", dish: "Apéritif & tapas", emoji: "🥂", categories: ["Crémant", "Rosé", "Blanc"], note: "Crémant de Bordeaux, rosé d'été" },
  { id: "fromage", dish: "Fromages affinés", emoji: "🧀", categories: ["Rouge", "Moelleux"], note: "Graves rouge, Sauternes sur bleu" },
  { id: "dessert", dish: "Desserts & pâtisseries", emoji: "🍰", categories: ["Moelleux", "Crémant"], note: "Sauternes, moelleux Bordeaux" },
  { id: "chocolat", dish: "Chocolat noir", emoji: "🍫", categories: ["Moelleux", "Rouge"], note: "Sauternes, Saint-Émilion corsé" },
  { id: "cuisine-asia", dish: "Cuisine asiatique & épicée", emoji: "🌶️", categories: ["Rosé", "Moelleux", "Blanc"], note: "Rosé fruité, moelleux" },
];

// ───────────────────────────────────────────────────────────────
// ROUGES (10 cuvées)
// ───────────────────────────────────────────────────────────────
const rouges: Wine[] = [
  {
    id: "chateau-das-graves-rouge",
    name: "Château D'As",
    chateau: "Château D'As",
    category: "Rouge",
    aoc: "AOC Graves",
    price: 9.9,
    description:
      "Au sommet d'une croupe dominant la vallée de la Garonne, le sol caillouteux du Château d'As absorbe la chaleur et concentre les parfums. Un vin très bouqueté, très coulant, signature des Graves.",
    image: "/ldp/wines/chateau-das-graves-rouge.png",
    featured: true,
    blend: "Merlot, Cabernet Sauvignon",
    millesime: "2019",
    alcool: "13,5%",
    temperature: "16–18°C",
    garde: "5–10 ans",
    degustation: {
      oeil: "Robe rouge profond aux reflets grenat, brillante et dense.",
      nez: "Nez intense de fruits noirs mûrs, notes épicées et fumées typiques des graves caillouteuses.",
      bouche: "Bouche charnue et coulante, tannins enrobés, finale longue sur le fruit et le cassis.",
    },
    accords: ["Viande rouge grillée", "Agneau rôti", "Fromages affinés"],
  },
  {
    id: "chateau-les-hauts-de-palette-cotes-de-bordeaux-rouge",
    name: "Château Les Hauts de Palette",
    chateau: "Château Les Hauts de Palette",
    category: "Rouge",
    aoc: "AOC Côtes de Bordeaux",
    price: 8.0,
    description:
      "Bien exposé sur un petit plateau éloigné des brouillards de la Garonne, 30 000 pieds de vignes produisent un excellent vin rouge. 40 000 bouteilles par an, l'un des meilleurs crus de Béguey depuis plus d'un siècle.",
    image: "/ldp/wines/chateau-les-hauts-de-palette-cotes-de-bordeaux-rouge.png",
    featured: true,
    blend: "Merlot dominant, Cabernet Sauvignon",
    millesime: "2020",
    alcool: "13%",
    temperature: "16–18°C",
    garde: "5–8 ans",
    degustation: {
      oeil: "Robe rubis éclatante, disque lumineux.",
      nez: "Nez ouvert de fruits rouges croquants, cerise et fraise des bois, touche florale.",
      bouche: "Bouche généreuse et souple, fruitée, équilibrée — la signature d'un cru de Béguey.",
    },
    accords: ["Viande mijotée", "Volaille rôtie", "Fromages de caractère"],
  },
  {
    id: "les-charmilles-bordeaux-rouge",
    name: "Les Charmilles des Hauts de Palette",
    chateau: "Les Hauts de Palette",
    category: "Rouge",
    aoc: "AOC Bordeaux",
    price: 5.9,
    description:
      "Un Bordeaux rouge franc et généreux, expression accessible du savoir-faire familial. À déguster dans sa jeunesse sur les fruits et la souplesse.",
    image: "/ldp/wines/les-charmilles-bordeaux-rouge.png",
    featured: true,
    blend: "Merlot, Cabernet Sauvignon",
    millesime: "2021",
    alcool: "12,5%",
    temperature: "15–17°C",
    garde: "2–5 ans",
    degustation: {
      oeil: "Robe rubis claire, reflets violacés.",
      nez: "Nez franc et fruité, notes de fruits rouges frais et de réglisse.",
      bouche: "Bouche souple et friande, tannins doux, finale fruitée accessible.",
    },
    accords: ["Charcuterie", "Plats du quotidien", "Apéritif dinatoire"],
  },
  {
    id: "carre-das-saint-emilion-rouge",
    name: "Carré d'As — Saint-Émilion",
    chateau: "Carré d'As",
    category: "Rouge",
    aoc: "AOC Saint-Émilion",
    price: 9.0,
    description:
      "L'assemblage signature Carré d'As — 80% Merlot, 20% Cabernet Sauvignon — décliné sur le grand terroir libournais de Saint-Émilion. Rondeur, finesse tannique et longueur veloutée.",
    image: "/ldp/wines/carre-das-saint-emilion-rouge.png",
    blend: "80% Merlot — 20% Cabernet Sauvignon",
    millesime: "2019",
    alcool: "13,5%",
    temperature: "16–18°C",
    garde: "6–12 ans",
    degustation: {
      oeil: "Robe rouge soutenue, reflets pourpres.",
      nez: "Nez de fruits noirs, prune et épices douces, touche boisée élégante.",
      bouche: "Bouche ronde et charpentée, tannins veloutés, finale longue et persistante.",
    },
    accords: ["Gibier", "Magret de canard", "Fromages affinés"],
  },
  {
    id: "carre-das-bordeaux-rouge",
    name: "Carré d'As — Bordeaux",
    chateau: "Carré d'As",
    category: "Rouge",
    aoc: "AOC Bordeaux",
    price: 5.0,
    description:
      "L'assemblage 80% Merlot / 20% Cabernet Sauvignon sur l'appellation Bordeaux. Accessible, fruité, équilibré — l'expression la plus ouverte du concept Carré d'As.",
    image: "/ldp/wines/carre-das-bordeaux-rouge.png",
    blend: "80% Merlot — 20% Cabernet Sauvignon",
    millesime: "2021",
    alcool: "12,5%",
    temperature: "15–17°C",
    garde: "2–5 ans",
    degustation: {
      oeil: "Robe rubis éclatante.",
      nez: "Nez fruité et gourmand, fruits rouges et note de réglisse.",
      bouche: "Bouche souple, équilibrée, tanins ronds — un vin de tous les jours.",
    },
    accords: ["Plats mijotés", "Pizzas", "Barbecue"],
  },
  {
    id: "carre-das-medoc-rouge",
    name: "Carré d'As — Médoc",
    chateau: "Carré d'As",
    category: "Rouge",
    aoc: "AOC Médoc",
    price: 7.9,
    description:
      "Le concept Carré d'As sur l'AOC Médoc. 80% Merlot, 20% Cabernet Sauvignon, élevé pour révéler la structure et le cachis typiques de la rive gauche.",
    image: "/ldp/wines/carre-das-medoc-rouge.png",
    blend: "80% Merlot — 20% Cabernet Sauvignon",
    millesime: "2019",
    alcool: "13%",
    temperature: "16–18°C",
    garde: "5–10 ans",
    degustation: {
      oeil: "Robe grenat profonde.",
      nez: "Nez de cassis, de cèdre et de cuir, signature du Médoc.",
      bouche: "Bouche structurée, tanniques nobles, finale épicée et longue.",
    },
    accords: ["Viande rouge", "Gibier", "Fromages de caractère"],
  },
  {
    id: "chateau-port-du-roy-graves-rouge",
    name: "Château Port du Roy",
    chateau: "Château Port du Roy",
    category: "Rouge",
    aoc: "AOC Graves",
    price: 6.5,
    description:
      "Distribué par HDP, ce Graves rouge est l'expression de Marie Hélène YUNG-THERON. Élégance et caractère graveleux au rendez-vous.",
    image: "/ldp/wines/chateau-port-du-roy-graves-rouge.png",
    blend: "Merlot, Cabernet Sauvignon",
    millesime: "2020",
    alcool: "13%",
    temperature: "16–18°C",
    garde: "4–8 ans",
    degustation: {
      oeil: "Robe rouge rubis, reflets brique.",
      nez: "Nez de fruits rouges et de poivron, note fumée.",
      bouche: "Bouche élégante et équilibrée, finale sur les épices douces.",
    },
    accords: ["Viande blanche", "Volaille rôtie", "Fromages"],
  },
  {
    id: "chateau-moulin-des-graves-saint-emilion-rouge",
    name: "Château Moulin des Graves",
    chateau: "Château Moulin des Graves",
    category: "Rouge",
    aoc: "AOC Saint-Émilion",
    price: 9.0,
    description:
      "Saint-Émilion rouge de la famille Yung, terroir libournais. Merlot dominant : un vin charpenté et soyeux, expression du grand terroir de la rive droite.",
    image: "/ldp/wines/chateau-moulin-des-graves-saint-emilion-rouge.png",
    blend: "Merlot dominant, Cabernet Franc",
    millesime: "2019",
    alcool: "13,5%",
    temperature: "16–18°C",
    garde: "6–12 ans",
    degustation: {
      oeil: "Robe pourpre intense.",
      nez: "Nez de fruits noirs, de truffe et de sous-bois.",
      bouche: "Bouche ample et soyeuse, tannins fondus, finale complexe.",
    },
    accords: ["Gibier à plumes", "Agneau", "Fromages affinés"],
  },
  {
    id: "15-barons-de-portets-graves-rouge",
    name: "15 Barons de Portets",
    chateau: "Château de Portets",
    category: "Rouge",
    aoc: "AOC Graves",
    price: 7.0,
    description:
      "Cuvée des 15 Barons de Portets, Graves rouge structuré et de garde, issu du terroir graveleux de Portets.",
    image: "/ldp/wines/15-barons-de-portets-graves-rouge.png",
    blend: "Merlot, Cabernet Sauvignon",
    millesime: "2019",
    alcool: "13%",
    temperature: "16–18°C",
    garde: "5–10 ans",
    degustation: {
      oeil: "Robe rouge profond.",
      nez: "Nez complexe de fruits noirs, de graphite et de réglisse.",
      bouche: "Bouche structurée, tannins présents mais élégants, longue finale.",
    },
    accords: ["Viande rouge", "Gibier", "Fromages de garde"],
  },
  {
    id: "chateau-saintongey-vieilles-vignes-rouge",
    name: "Château Saintongey Vieilles Vignes",
    chateau: "Château Saintongey",
    category: "Rouge",
    aoc: "AOC Bordeaux",
    price: 5.5,
    description:
      "Issue des vieilles vignes du Château Saintongey, acquis en 1993 sur le Haut Benauge. Concentration et caractère, expression du vieil encépagement.",
    image: "/ldp/wines/chateau-saintongey-vieilles-vignes-rouge.png",
    blend: "Vieilles vignes Merlot, Cabernet",
    millesime: "2020",
    alcool: "13%",
    temperature: "15–17°C",
    garde: "3–7 ans",
    degustation: {
      oeil: "Robe rubis dense.",
      nez: "Nez concentré de fruits noirs, note épicée.",
      bouche: "Bouche charpentée, matière concentrée des vieilles vignes, finale longue.",
    },
    accords: ["Viande mijotée", "Civet", "Fromages affinés"],
  },
];

// ───────────────────────────────────────────────────────────────
// BLANCS (6 cuvées)
// ───────────────────────────────────────────────────────────────
const blancs: Wine[] = [
  {
    id: "chateau-de-portets-graves-blanc",
    name: "Château de Portets",
    chateau: "Château de Portets",
    category: "Blanc",
    aoc: "AOC Graves",
    price: 10.5,
    description:
      "Graves blanc d'exception, vin de Marie Hélène YUNG-THERON. Fraîcheur, minéralité et arômes floraux sur le terroir graveleux de Portets.",
    image: "/ldp/wines/chateau-de-portets-graves-blanc.png",
    featured: true,
    blend: "Sémillon, Sauvignon Blanc",
    millesime: "2021",
    alcool: "12,5%",
    temperature: "9–11°C",
    garde: "3–6 ans",
    degustation: {
      oeil: "Robe or pâle, reflets verts.",
      nez: "Nez floral et minéral, notes d'agrumes, de pêche et de buis.",
      bouche: "Bouche fraîche et ample, finale minérale élégante.",
    },
    accords: ["Fruits de mer", "Poisson grillé", "Fromages de chèvre"],
  },
  {
    id: "carre-das-graves-blanc",
    name: "Carré d'As — Graves Blanc",
    chateau: "Carré d'As",
    category: "Blanc",
    aoc: "AOC Graves",
    price: 6.9,
    description:
      "Le concept Carré d'As en blanc sur l'AOC Graves. Minéralité et gras, un Graves blanc expressif et droit.",
    image: "/ldp/wines/carre-das-graves-blanc.png",
    blend: "Sémillon, Sauvignon Blanc",
    millesime: "2021",
    alcool: "12%",
    temperature: "9–11°C",
    garde: "2–5 ans",
    degustation: {
      oeil: "Robe or clair.",
      nez: "Nez d'agrumes et de fleurs blanches.",
      bouche: "Bouche droite, minérale, finale fraîche.",
    },
    accords: ["Fruits de mer", "Apéritif", "Poisson"],
  },
  {
    id: "cuvee-du-moulin-entre-deux-mers-blanc",
    name: "Cuvée du Moulin",
    chateau: "Château Saintongey",
    category: "Blanc",
    aoc: "AOC Entre-Deux-Mers",
    price: 5.9,
    description:
      "Entre-Deux-Mers de la cuvée du Moulin (Château Saintongey). Blanc sec, vif et floral, l'expression franche de l'Entre-Deux-Mers.",
    image: "/ldp/wines/cuvee-du-moulin-entre-deux-mers-blanc.png",
    blend: "Sauvignon, Sémillon, Muscadelle",
    millesime: "2022",
    alcool: "12%",
    temperature: "8–10°C",
    garde: "1–3 ans",
    degustation: {
      oeil: "Robe jaune pâle, reflets verts.",
      nez: "Nez vif d'agrumes, de buis et de fleurs fraîches.",
      bouche: "Bouche fraîche, vive et désaltérante, finale acidulée.",
    },
    accords: ["Fruits de mer", "Salade composée", "Apéritif"],
  },
  {
    id: "carre-das-bordeaux-blanc",
    name: "Carré d'As — Bordeaux Blanc",
    chateau: "Carré d'As",
    category: "Blanc",
    aoc: "AOC Bordeaux",
    price: 5.0,
    description:
      "Le concept Carré d'As en blanc, AOC Bordeaux. Fraîcheur et fruit, un blanc d'apéritif gourmand et accessible.",
    image: "/ldp/wines/carre-das-bordeaux-blanc.png",
    blend: "Sauvignon, Sémillon",
    millesime: "2022",
    alcool: "12%",
    temperature: "8–10°C",
    garde: "1–3 ans",
    degustation: {
      oeil: "Robe pâle et brillante.",
      nez: "Nez fruité, agrumes et pêche blanche.",
      bouche: "Bouche fraîche et fruitée, finale souple.",
    },
    accords: ["Apéritif", "Salade", "Poisson léger"],
  },
  {
    id: "chateau-du-barail-bordeaux-blanc",
    name: "Château du Barail",
    chateau: "Château du Barail",
    category: "Blanc",
    aoc: "AOC Bordeaux",
    price: 4.5,
    description:
      "Château du Barail, AOC Bordeaux, partie intégrante du Château Haut Mondain sur la croupe graveleuse de Mourens. Blanc frais et équilibré.",
    image: "/ldp/wines/chateau-du-barail-bordeaux-blanc.png",
    blend: "Sauvignon, Sémillon",
    millesime: "2022",
    alcool: "11,5%",
    temperature: "8–10°C",
    garde: "1–3 ans",
    degustation: {
      oeil: "Robe claire.",
      nez: "Nez d'agrumes et de fleurs.",
      bouche: "Bouche fraîche et équilibrée.",
    },
    accords: ["Fruits de mer", "Apéritif", "Salade"],
  },
  {
    id: "les-passes-darguin-bordeaux-blanc",
    name: "Les Passes D'Arguin",
    chateau: "Les Hauts de Palette",
    category: "Blanc",
    aoc: "AOC Bordeaux",
    price: 4.5,
    description:
      "Bordeaux blanc vif et aromatique, idéal en apéritif ou sur des fruits de mer. Accessible, franc et désaltérant.",
    image: "/ldp/wines/les-passes-darguin-bordeaux-blanc.png",
    blend: "Sauvignon, Sémillon",
    millesime: "2022",
    alcool: "11,5%",
    temperature: "8–10°C",
    garde: "1–2 ans",
    degustation: {
      oeil: "Robe jaune pâle.",
      nez: "Nez vif et aromatique, pamplemousse et fleurs.",
      bouche: "Bouche désaltérante, finale franche.",
    },
    accords: ["Apéritif", "Fruits de mer", "Salade estivale"],
  },
];

// ───────────────────────────────────────────────────────────────
// ROSÉS (4 cuvées)
// ───────────────────────────────────────────────────────────────
const roses: Wine[] = [
  {
    id: "haut-das-bordeaux-rose",
    name: "Haut d'As",
    chateau: "Château D'As",
    category: "Rosé",
    aoc: "AOC Bordeaux",
    price: 5.5,
    description:
      "Haut d'As, le rosé signature du Château d'As. AOC Bordeaux, issu d'une saignée de nos parcelles : fruité, élégant et désaltérant.",
    image: "/ldp/wines/haut-das-bordeaux-rose.png",
    featured: true,
    blend: "Merlot (saignée)",
    millesime: "2022",
    alcool: "12%",
    temperature: "8–10°C",
    garde: "1–2 ans",
    degustation: {
      oeil: "Robe rose pâle, reflets saumonés.",
      nez: "Nez de fruits rouges frais, fraise et pamplemousse rose.",
      bouche: "Bouche fraîche et gourmande, finale fruitée et désaltérante.",
    },
    accords: ["Apéritif", "Salade estivale", "Cuisine asiatique"],
  },
  {
    id: "carre-das-bordeaux-rose",
    name: "Carré d'As — Rosé",
    chateau: "Carré d'As",
    category: "Rosé",
    aoc: "AOC Bordeaux",
    price: 5.0,
    description:
      "Le concept Carré d'As en rosé, AOC Bordeaux. Franc et fruité, le rosé d'été de la maison, à savourer frais.",
    image: "/ldp/wines/carre-das-bordeaux-rose.png",
    blend: "Merlot, Cabernet (saignée)",
    millesime: "2022",
    alcool: "12%",
    temperature: "8–10°C",
    garde: "1–2 ans",
    degustation: {
      oeil: "Robe rose soutenue.",
      nez: "Nez de fruits rouges et d'agrumes.",
      bouche: "Bouche fruitée et vive, finale rafraîchissante.",
    },
    accords: ["Apéritif", "Barbecue", "Salade composée"],
  },
  {
    id: "la-cabane-tchanquee-bordeaux-rose",
    name: "La Cabane Tchanquée",
    chateau: "Les Hauts de Palette",
    category: "Rosé",
    aoc: "AOC Bordeaux",
    price: 4.5,
    description:
      "Bordeaux rosé gourmand et désaltérant, clin d'œil aux cabanes tchanquées du Bassin d'Arcachon. Plage, soleil, fraîcheur.",
    image: "/ldp/wines/la-cabane-tchanquee-bordeaux-rose.png",
    blend: "Merlot (saignée)",
    millesime: "2022",
    alcool: "11,5%",
    temperature: "8–10°C",
    garde: "1 an",
    degustation: {
      oeil: "Robe rose brillant.",
      nez: "Nez de petits fruits rouges et de bonbon anglaise.",
      bouche: "Bouche gourmande et ronde, finale sur la fraise.",
    },
    accords: ["Apéritif", "Fruits de mer", "Plage & barbecue"],
  },
  {
    id: "chateau-du-barail-bordeaux-rose",
    name: "Château du Barail",
    chateau: "Château du Barail",
    category: "Rosé",
    aoc: "AOC Bordeaux",
    price: 4.5,
    description:
      "Rosé du Château du Barail, AOC Bordeaux. Frais, acidulé, sur les petits fruits rouges — un rosé de soif sincère.",
    image: "/ldp/wines/chateau-du-barail-bordeaux-rose.png",
    blend: "Merlot (saignée)",
    millesime: "2022",
    alcool: "11,5%",
    temperature: "8–10°C",
    garde: "1 an",
    degustation: {
      oeil: "Robe rose pâle.",
      nez: "Nez de fruits rouges frais et d'agrumes.",
      bouche: "Bouche fraîche et acidulée, finale désaltérante.",
    },
    accords: ["Apéritif", "Salade", "Poisson léger"],
  },
];

// ───────────────────────────────────────────────────────────────
// MOELLEUX (5 cuvées)
// ───────────────────────────────────────────────────────────────
const moelleux: Wine[] = [
  {
    id: "marquis-de-bommes-sauternes-moelleux",
    name: "Marquis de Bommes",
    chateau: "Marquis de Bommes",
    category: "Moelleux",
    aoc: "AOC Sauternes",
    price: 13.9,
    description:
      "Sauternes de la maison, AOC Sauternes. Or liquide, botrytis noble, miel et fruits confits — l'apogée du moelleux bordelais.",
    image: "/ldp/wines/marquis-de-bommes-sauternes-moelleux.png",
    featured: true,
    blend: "Sémillon, Sauvignon, Muscadelle",
    millesime: "2018",
    alcool: "13,5%",
    temperature: "10–12°C",
    garde: "10–30 ans",
    degustation: {
      oeil: "Robe or profond, reflets ambrés.",
      nez: "Nez intense de miel, d'abricot sec, de fleurs blanches et de botrytis.",
      bouche: "Bouche onctueuse et liquoreuse, équilibre sucre/acidité remarquable, finale infinie.",
    },
    accords: ["Foie gras", "Fromage bleu", "Dessert aux fruits"],
  },
  {
    id: "les-charmilles-de-saintongey-vv-moelleux",
    name: "Les Charmilles de Saintongey Vieilles Vignes",
    chateau: "Château Saintongey",
    category: "Moelleux",
    aoc: "AOC Bordeaux",
    price: 5.5,
    description:
      "Moelleux des vieilles vignes de Saintongey, AOC Bordeaux. Concentration et sucre résiduel maîtrisé, un moelleux de caractère.",
    image: "/ldp/wines/les-charmilles-de-saintongey-vv-moelleux.png",
    blend: "Sémillon, Sauvignon",
    millesime: "2021",
    alcool: "12%",
    temperature: "9–11°C",
    garde: "3–6 ans",
    degustation: {
      oeil: "Robe or clair.",
      nez: "Nez de fruits confits et de fleurs blanches.",
      bouche: "Bouche moelleuse et fraîche, équilibre fruit/ douceur.",
    },
    accords: ["Apéritif", "Fromage de chèvre", "Dessert léger"],
  },
  {
    id: "carre-das-bordeaux-moelleux",
    name: "Carré d'As — Moelleux",
    chateau: "Carré d'As",
    category: "Moelleux",
    aoc: "AOC Bordeaux",
    price: 5.0,
    description:
      "Le concept Carré d'As en moelleux, AOC Bordeaux. Doux et miellé, un moelleux d'apéritif ou de dessert, accessible et gourmand.",
    image: "/ldp/wines/carre-das-bordeaux-moelleux.png",
    blend: "Sémillon, Sauvignon",
    millesime: "2021",
    alcool: "11,5%",
    temperature: "9–11°C",
    garde: "2–5 ans",
    degustation: {
      oeil: "Robe jaune doré.",
      nez: "Nez de miel et de fruits blancs confits.",
      bouche: "Bouche douce et souple, finale fruitée.",
    },
    accords: ["Apéritif", "Dessert", "Fromage bleu"],
  },
  {
    id: "duc-depernon-bordeaux-blanc-moelleux",
    name: "Duc d'Épernon",
    chateau: "Les Hauts de Palette",
    category: "Moelleux",
    aoc: "AOC Bordeaux",
    price: 5.0,
    description:
      "Bordeaux blanc moelleux, marque historique HDP. Doux et floral, un moelleux tout en rondeur et en souplesse.",
    image: "/ldp/wines/duc-depernon-bordeaux-blanc-moelleux.png",
    blend: "Sémillon, Sauvignon",
    millesime: "2021",
    alcool: "11,5%",
    temperature: "9–11°C",
    garde: "2–4 ans",
    degustation: {
      oeil: "Robe or clair.",
      nez: "Nez floral et miellé.",
      bouche: "Bouche ronde et souple, finale douce.",
    },
    accords: ["Apéritif", "Dessert léger", "Fromage doux"],
  },
  {
    id: "baron-de-gascq-bordeaux-blanc-moelleux",
    name: "Baron de Gascq",
    chateau: "Les Hauts de Palette",
    category: "Moelleux",
    aoc: "AOC Bordeaux",
    price: 4.5,
    description:
      "Bordeaux blanc moelleux, Baron de Gascq. Léger, fruité, un moelleux de tous les jours, à servir bien frais.",
    image: "/ldp/wines/baron-de-gascq-bordeaux-blanc-moelleux.png",
    blend: "Sémillon, Sauvignon",
    millesime: "2021",
    alcool: "11%",
    temperature: "8–10°C",
    garde: "1–3 ans",
    degustation: {
      oeil: "Robe jaune pâle.",
      nez: "Nez de fruits blancs et de fleurs.",
      bouche: "Bouche légère et fraîche, douceur discrète.",
    },
    accords: ["Apéritif", "Dessert léger", "Fromage frais"],
  },
];

// ───────────────────────────────────────────────────────────────
// DÉCOUVERTE — Crémant (1 cuvée)
// ───────────────────────────────────────────────────────────────
const cremants: Wine[] = [
  {
    id: "les-bulles-des-hauts-de-palette-reserve-cremant",
    name: "Les Bulles des Hauts de Palette — Réserve",
    chateau: "Les Hauts de Palette",
    category: "Crémant",
    aoc: "AOC Crémant de Bordeaux",
    price: 7.95,
    description:
      "Notre crémant de Bordeaux, élaboré selon la méthode traditionnelle. Fine bulle, notes de pain grillé et d'agrumes — l'élégance effervescente de la maison.",
    image: "/ldp/wines/les-bulles-des-hauts-de-palette-reserve-cremant.png",
    featured: true,
    blend: "Sémillon, Cabernet Franc, Cabernet Sauvignon",
    millesime: "NV",
    alcool: "12%",
    temperature: "6–8°C",
    garde: "2–4 ans",
    degustation: {
      oeil: "Robe or pâle, bulle fine et persistante.",
      nez: "Nez de pain grillé, de brioche et d'agrumes.",
      bouche: "Bouche vive et élégante, effervescence crémeuse, finale fraîche.",
    },
    accords: ["Apéritif", "Fruits de mer", "Dessert"],
  },
];

export const wines: Wine[] = [
  ...rouges,
  ...blancs,
  ...roses,
  ...moelleux,
  ...cremants,
];

export const wineCategories = [
  {
    name: "Vins Rouges",
    short: "Rouge",
    desc: "AOC Bordeaux, AOC Graves, AOC Saint-Émilion, AOC Médoc, AOC Côtes de Bordeaux.",
    image: "/ldp/cat-rouges.png",
    category: "Rouge" as WineCategory,
    count: rouges.length,
  },
  {
    name: "Vins Blancs",
    short: "Blanc",
    desc: "AOC Bordeaux, AOC Graves, AOC Entre-Deux-Mers.",
    image: "/ldp/cat-blancs.png",
    category: "Blanc" as WineCategory,
    count: blancs.length,
  },
  {
    name: "Vins Rosés",
    short: "Rosé",
    desc: "Notre sélection de vins de Bordeaux rosés.",
    image: "/ldp/cat-roses.png",
    category: "Rosé" as WineCategory,
    count: roses.length,
  },
  {
    name: "Vins Moelleux",
    short: "Moelleux",
    desc: "AOC Sauternes, AOC Bordeaux.",
    image: "/ldp/cat-moelleux.png",
    category: "Moelleux" as WineCategory,
    count: moelleux.length,
  },
  {
    name: "Crémant",
    short: "Crémant",
    desc: "AOC Crémant de Bordeaux — méthode traditionnelle.",
    image: "/ldp/cat-blancs.png",
    category: "Crémant" as WineCategory,
    count: cremants.length,
  },
];

// Coffret signature (produit phare officiel)
export const coffretCarreDas = {
  name: "Coffret Carré d'As",
  subtitle: "1 assemblage, 4 terroirs",
  description:
    "Sur les bases d'un même assemblage, 80% Merlot et 20% Cabernet Sauvignon, avec les 4 différents grands terroirs, le concept Carré d'As se décompose en quatre phases : Graves, Bordeaux, Médoc, Saint-Émilion.",
  image: "/ldp/wines/coffret-carre-das.png",
  terroirs: ["Graves", "Bordeaux", "Médoc", "Saint-Émilion"],
  blend: "80% Merlot — 20% Cabernet Sauvignon",
  price: 30.0,
};
