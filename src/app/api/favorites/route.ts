import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { safeDb } from "@/lib/api-helpers";

/** POST /api/favorites — enregistre / retire un vin des favoris (cellier).
 *  Body : { wineId: string, session: string, action: "add" | "remove" }
 *  Le `session` est un identifiant anonyme généré côté client (localStorage).
 *  Permet à l'admin de voir quels vins sont les plus aimés.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const wineId = typeof body?.wineId === "string" ? body.wineId : "";
    const session = typeof body?.session === "string" ? body.session : "";
    const action = body?.action === "remove" ? "remove" : "add";

    if (!wineId || !session) {
      return NextResponse.json(
        { ok: false, error: "wineId et session requis." },
        { status: 400 }
      );
    }

    if (action === "add") {
      const res = await safeDb(() =>
        db.favorite.upsert({
          where: { wineId_session: { wineId, session } },
          create: { wineId, session },
          update: {},
        })
      );
      if (!res.ok) {
        // Base injoignable : on ne bloque pas le favori local
        return NextResponse.json({ ok: true, warning: "Non persisté (base injoignable)." });
      }
    } else {
      const res = await safeDb(() =>
        db.favorite.deleteMany({ where: { wineId, session } })
      );
      if (!res.ok) {
        return NextResponse.json({ ok: true, warning: "Non persisté (base injoignable)." });
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[favorites] error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur." },
      { status: 500 }
    );
  }
}
