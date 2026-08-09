import { NextResponse } from "next/server";
import { clearAdminSession } from "@/lib/auth";

/** POST /api/admin/logout — déconnexion admin. */
export async function POST() {
  try {
    await clearAdminSession();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[admin/logout] error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur." },
      { status: 500 }
    );
  }
}
