import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, safeDb } from "@/lib/api-helpers";

/** GET /api/admin/favorites — vins aimés par les visiteurs (agrégé).
 *  Retourne le nombre total de favoris, le nombre de visiteurs uniques,
 *  et le top des vins les plus aimés.
 */
export async function GET(_req: NextRequest) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const totalRes = await safeDb(() => db.favorite.count());
  const uniqueRes = await safeDb(() =>
    db.favorite.groupBy({ by: ["session"], _count: { _all: true } })
  );

  // Top vins par nombre de favoris
  const topRes = await safeDb(() =>
    db.wine.findMany({
      orderBy: { favorites: { _count: "desc" } },
      take: 50,
      include: { _count: { select: { favorites: true } } },
    })
  );

  if (!totalRes.ok || !uniqueRes.ok || !topRes.ok) {
    return NextResponse.json({
      ok: false,
      error: "Base de données injoignable.",
      total: 0,
      uniqueVisitors: 0,
      wines: [],
    });
  }

  return NextResponse.json({
    ok: true,
    total: totalRes.data,
    uniqueVisitors: uniqueRes.data.length,
    wines: topRes.data
      .filter((w) => w._count.favorites > 0)
      .map((w) => ({
        id: w.id,
        name: w.name,
        chateau: w.chateau,
        category: w.category,
        aoc: w.aoc,
        image: w.image,
        count: w._count.favorites,
      })),
  });
}
