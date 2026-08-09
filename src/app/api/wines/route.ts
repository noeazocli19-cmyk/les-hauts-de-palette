import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { safeDb } from "@/lib/api-helpers";

/** GET /api/wines — liste publique des vins (catalogue du site).
 *  Query : ?category=Rouge | ?featured=true
 *  Dégrade proprement si la base n'est pas configurée : renvoie un drapeau
 *  `fallback: true` pour que le front utilise les données statiques.
 */
export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const category = url.searchParams.get("category");
  const featured = url.searchParams.get("featured") === "true";

  const where: Record<string, unknown> = {};
  if (category) where.category = category;
  if (featured) where.featured = true;

  const res = await safeDb(() =>
    db.wine.findMany({
      where,
      orderBy: [{ featured: "desc" }, { createdAt: "asc" }],
    })
  );

  if (!res.ok) {
    return NextResponse.json({
      ok: false,
      fallback: true,
      wines: [],
      error: "Base de données non configurée — affichage du catalogue statique.",
    });
  }

  return NextResponse.json({ ok: true, fallback: false, wines: res.data });
}
