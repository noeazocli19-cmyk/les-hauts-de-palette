import { cookies } from "next/headers";
import { NextRequest } from "next/server";

/**
 * Authentification admin simple par mot de passe (variable d'env ADMIN_PASSWORD).
 * Une session est posée dans un cookie httpOnly `ldp_admin`.
 *
 * Pour un déploiement production, remplacez ce mécanisme par NextAuth.js
 * (déjà disponible dans le projet) ou tout autre fournisseur d'identité.
 */

const COOKIE_NAME = "ldp_admin";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 jours

/** Mot de passe admin (à définir dans .env : ADMIN_PASSWORD). */
export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "hauts-de-palette-2025";
}

/** Token de session signé simplement (obfuscation légère — pas une sécurité forte). */
function makeToken(): string {
  // Pour une démo / un back-office interne : token = base64(password + timestamp).
  // NextAuth est recommandé pour une vraie sécurité.
  const raw = `${getAdminPassword()}:${Math.floor(Date.now() / 1000)}`;
  return Buffer.from(raw, "utf8").toString("base64");
}

function verifyToken(token: string): boolean {
  try {
    const decoded = Buffer.from(token, "base64").toString("utf8");
    const [pwd] = decoded.split(":");
    return pwd === getAdminPassword();
  } catch {
    return false;
  }
}

/** Poser le cookie de session après connexion réussie. */
export async function setAdminSession() {
  const store = await cookies();
  store.set(COOKIE_NAME, makeToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

/** Supprimer la session (déconnexion). */
export async function clearAdminSession() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

/** Vérifier la session courante (depuis les cookies de la requête). */
export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return false;
  return verifyToken(token);
}

/** Vérifier la session depuis un NextRequest (middleware-style). */
export function isAuthenticatedRequest(req: NextRequest): boolean {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  if (!token) return false;
  return verifyToken(token);
}

export { COOKIE_NAME };
