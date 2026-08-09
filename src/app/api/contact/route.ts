import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { safeDb } from "@/lib/api-helpers";

/** POST /api/contact — soumission du formulaire de contact public.
 *  Persiste le message en base (visible dans l'espace admin > Messages).
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const project = typeof body?.project === "string" ? body.project.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Nom, email et message sont requis." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Adresse e-mail invalide." },
        { status: 400 }
      );
    }

    const res = await safeDb(() =>
      db.message.create({
        data: { name, email, phone, project, message },
      })
    );

    if (!res.ok) {
      // Dégradation : on accepte quand même (message non persisté mais
      // l'utilisateur ne doit pas être bloqué côté front).
      console.warn("[contact] message non persisté (base injoignable)");
      return NextResponse.json({
        ok: true,
        warning: "Message reçu (base non configurée — non persisté).",
      });
    }

    return NextResponse.json(
      { ok: true, message: "Message envoyé. Nous vous répondrons rapidement." },
      { status: 201 }
    );
  } catch (err) {
    console.error("[contact] error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur, réessayez plus tard." },
      { status: 500 }
    );
  }
}
