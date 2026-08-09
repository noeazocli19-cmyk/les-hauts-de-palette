import { NextRequest, NextResponse } from "next/server";
import { getAdminPassword, setAdminSession, clearAdminSession, isAuthenticated } from "@/lib/auth";

/** POST /api/admin/login — connexion admin (vérifie le mot de passe). */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const password = typeof body?.password === "string" ? body.password : "";

    if (!password) {
      return NextResponse.json(
        { ok: false, error: "Mot de passe requis." },
        { status: 400 }
      );
    }

    if (password !== getAdminPassword()) {
      return NextResponse.json(
        { ok: false, error: "Mot de passe incorrect." },
        { status: 401 }
      );
    }

    await setAdminSession();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[admin/login] error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur." },
      { status: 500 }
    );
  }
}

/** GET /api/admin/login — vérifie l'état de la session. */
export async function GET() {
  const authed = await isAuthenticated();
  return NextResponse.json({ ok: true, authed });
}
