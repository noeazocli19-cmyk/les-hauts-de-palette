import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { safeDb } from "@/lib/api-helpers";

/** POST /api/newsletter — inscription newsletter (email persisté en base). */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Adresse e-mail invalide." },
        { status: 400 }
      );
    }

    const existing = await safeDb(() =>
      db.newsletterSubscriber.findUnique({ where: { email } })
    );
    if (existing.ok && existing.data) {
      return NextResponse.json(
        { ok: true, message: "Vous êtes déjà inscrit à notre newsletter." },
        { status: 200 }
      );
    }

    const created = await safeDb(() =>
      db.newsletterSubscriber.create({ data: { email } })
    );
    if (!created.ok) {
      // Base injoignable : on confirme quand même côté front (non persisté)
      return NextResponse.json({
        ok: true,
        message: "Inscription confirmée. Merci !",
        warning: "Non persisté (base non configurée).",
      });
    }

    return NextResponse.json(
      { ok: true, message: "Inscription confirmée. Merci !" },
      { status: 201 }
    );
  } catch (err) {
    console.error("[newsletter] error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur, réessayez plus tard." },
      { status: 500 }
    );
  }
}

/** GET /api/newsletter — compte le nombre d'inscrits. */
export async function GET() {
  const res = await safeDb(() => db.newsletterSubscriber.count());
  return NextResponse.json({ ok: true, count: res.ok ? res.data : 0 });
}
