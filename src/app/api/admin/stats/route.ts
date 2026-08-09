import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, safeDb } from "@/lib/api-helpers";

/** GET /api/admin/stats — tableau de bord : compteurs globaux. */
export async function GET() {
  const guard = await requireAdmin();
  if (guard) return guard;

  const [wines, messages, unread, favorites, uniqueFav, visits, uniqueVisits, newsletter] =
    await Promise.all([
      safeDb(() => db.wine.count()),
      safeDb(() => db.message.count({ where: { archived: false } })),
      safeDb(() => db.message.count({ where: { read: false, archived: false } })),
      safeDb(() => db.favorite.count()),
      safeDb(() => db.favorite.groupBy({ by: ["session"], _count: { _all: true } })),
      safeDb(() => db.visit.count()),
      safeDb(() => db.visit.groupBy({ by: ["session"], _count: { _all: true } })),
      safeDb(() => db.newsletterSubscriber.count()),
    ]);

  // Toutes les requêtes peuvent échouer indépendamment — on dégrade proprement.
  return NextResponse.json({
    ok: true,
    dbAvailable: wines.ok,
    wines: wines.ok ? wines.data : 0,
    messages: messages.ok ? messages.data : 0,
    unreadMessages: unread.ok ? unread.data : 0,
    favorites: favorites.ok ? favorites.data : 0,
    uniqueFavoriters: uniqueFav.ok ? uniqueFav.data.length : 0,
    visits: visits.ok ? visits.data : 0,
    uniqueVisitors: uniqueVisits.ok ? uniqueVisits.data.length : 0,
    newsletter: newsletter.ok ? newsletter.data : 0,
  });
}
