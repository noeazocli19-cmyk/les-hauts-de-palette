import { NextResponse } from "next/server";
import { isAuthenticated } from "./auth";

/**
 * Garde d'authentification pour les routes API admin.
 * Retourne null si authentifié, sinon une réponse 401.
 */
export async function requireAdmin(): Promise<NextResponse | null> {
  const ok = await isAuthenticated();
  if (!ok) {
    return NextResponse.json(
      { ok: false, error: "Non autorisé. Connectez-vous." },
      { status: 401 }
    );
  }
  return null;
}

/**
 * Exécute une opération DB de manière sécurisée.
 * Retourne { data } en cas de succès, ou { error } en cas d'échec
 * (base non configurée / injoignable). Utilisé partout pour la dégradation
 * gracieuse : le site public continue de fonctionner sans base.
 */
export async function safeDb<T>(
  fn: () => Promise<T>
): Promise<{ ok: true; data: T } | { ok: false; error: string }> {
  try {
    const data = await fn();
    return { ok: true, data };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Erreur base de données.";
    console.error("[db] safeDb error:", msg);
    return { ok: false, error: msg };
  }
}

/** Génère un slug URL-friendly depuis un nom. */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}
