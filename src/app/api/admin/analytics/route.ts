import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, safeDb } from "@/lib/api-helpers";

/** GET /api/admin/analytics — visites par page + séries temporelles.
 *  Query : ?days=30 (fenêtre temporelle, défaut 30 jours)
 */
export async function GET(req: NextRequest) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const url = new URL(req.url);
  const days = Math.min(Math.max(parseInt(url.searchParams.get("days") || "30", 10) || 30, 1), 365);
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  // Visites par page (top)
  const byPageRes = await safeDb(() =>
    db.visit.groupBy({
      by: ["page"],
      _count: { _all: true },
      where: { createdAt: { gte: since } },
      orderBy: { _count: { all: "desc" } },
    })
  );

  // Visiteurs uniques par page
  const uniqueByPageRes = await safeDb(() =>
    db.visit.groupBy({
      by: ["page"],
      _count: { session: true },
      where: { createdAt: { gte: since }, session: { not: null } },
    })
  );

  // Série temporelle : visites par jour (7 derniers jours)
  const seriesSince = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const seriesRes = await safeDb(() =>
    db.visit.findMany({
      where: { createdAt: { gte: seriesSince } },
      select: { createdAt: true, page: true },
    })
  );

  // Total + visiteurs uniques sur la fenêtre
  const totalRes = await safeDb(() => db.visit.count({ where: { createdAt: { gte: since } } }));
  const uniqueRes = await safeDb(() =>
    db.visit.groupBy({
      by: ["session"],
      _count: { _all: true },
      where: { createdAt: { gte: since } },
    })
  );

  // Agréger la série par jour
  const dayMap = new Map<string, number>();
  if (seriesRes.ok) {
    for (const v of seriesRes.data) {
      const d = new Date(v.createdAt);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      dayMap.set(key, (dayMap.get(key) || 0) + 1);
    }
  }
  // Construire les 7 derniers jours
  const series: { date: string; label: string; count: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const label = d.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric" });
    series.push({ date: key, label, count: dayMap.get(key) || 0 });
  }

  const uniqueByPageMap = new Map<string, number>();
  if (uniqueByPageRes.ok) {
    for (const r of uniqueByPageRes.data) {
      // _count.session compte les sessions distinctes en mode groupBy (approx via count)
      uniqueByPageMap.set(r.page, r._count.session);
    }
  }

  return NextResponse.json({
    ok: true,
    days,
    total: totalRes.ok ? totalRes.data : 0,
    uniqueVisitors: uniqueRes.ok ? uniqueRes.data.length : 0,
    byPage: byPageRes.ok
      ? byPageRes.data.map((p) => ({
          page: p.page,
          count: p._count._all,
          unique: uniqueByPageMap.get(p.page) || 0,
        }))
      : [],
    series,
  });
}
