import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { safeDb } from "@/lib/api-helpers";

/** POST /api/visits — enregistre une visite de page (analytics).
 *  Body : { page: string, session?: string }
 *  Utilisé notamment par la page Blog pour comptabiliser les visiteurs.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const page = typeof body?.page === "string" ? body.page : "";
    const session = typeof body?.session === "string" ? body.session : null;

    if (!page) {
      return NextResponse.json(
        { ok: false, error: "page requis." },
        { status: 400 }
      );
    }

    const referer = req.headers.get("referer") || null;
    const userAgent = req.headers.get("user-agent") || null;

    const res = await safeDb(() =>
      db.visit.create({ data: { page, session, referer, userAgent } })
    );

    if (!res.ok) {
      return NextResponse.json({ ok: true, warning: "Non persisté (base injoignable)." });
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("[visits] error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur." },
      { status: 500 }
    );
  }
}
