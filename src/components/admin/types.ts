/** Types & helpers partagés par l'espace admin (front-office back-office). */

export type WineCategory = "Rouge" | "Blanc" | "Rosé" | "Moelleux" | "Crémant";

export const WINE_CATEGORIES: WineCategory[] = [
  "Rouge",
  "Blanc",
  "Rosé",
  "Moelleux",
  "Crémant",
];

/** Couleur de pastille pour chaque catégorie de vin. */
export function categoryColor(category: string): string {
  switch (category) {
    case "Rouge":
      return "#7a1e2b";
    case "Blanc":
      return "#d9c168";
    case "Rosé":
      return "#e88b9a";
    case "Moelleux":
      return "#c98a2e";
    case "Crémant":
      return "#b9c06a";
    default:
      return "#888888";
  }
}

/** Type Wine tel que renvoyé par GET /api/admin/wines (forme DB). */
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
  blend: string | null;
  blendParts: { cepage: string; percent: number }[] | null;
  millesime: string | null;
  alcool: string | null;
  temperature: string | null;
  garde: string | null;
  degOeil: string | null;
  degNez: string | null;
  degBouche: string | null;
  accords: string[];
  featured: boolean;
  isSeed: boolean;
  createdAt: string;
  _count?: { favorites: number };
}

/** Type Message (formulaire de contact). */
export interface Message {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  project: string | null;
  message: string;
  read: boolean;
  archived: boolean;
  createdAt: string;
}

/** Type TopWine (favoris). */
export interface TopWine {
  id: string;
  name: string;
  chateau: string;
  category: string;
  aoc: string;
  image: string;
  count: number;
}

/** Type Stats (dashboard). */
export interface StatsResponse {
  ok: boolean;
  dbAvailable: boolean;
  wines: number;
  messages: number;
  unreadMessages: number;
  favorites: number;
  uniqueFavoriters: number;
  visits: number;
  uniqueVisitors: number;
  newsletter: number;
}

/** Type Analytics. */
export interface AnalyticsResponse {
  ok: boolean;
  days: number;
  total: number;
  uniqueVisitors: number;
  byPage: { page: string; count: number; unique: number }[];
  series: { date: string; label: string; count: number }[];
}

/** Libellés français pour les pages visitées. */
export const PAGE_LABELS: Record<string, string> = {
  accueil: "Accueil",
  vins: "Vins",
  blog: "Blog",
  chateaux: "Châteaux",
  maison: "La Maison",
  contact: "Contact",
  accords: "Accords",
  cellier: "Cellier",
  faq: "FAQ",
  pros: "Pros",
  legal: "Mentions légales",
  cgv: "CGV",
};

export function pageLabel(page: string): string {
  return PAGE_LABELS[page] ?? page;
}

/** Filtre les query params enfetch JSON helper. */
export async function apiFetch<T>(
  url: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });
  return (await res.json().catch(() => ({ ok: false }))) as T;
}
