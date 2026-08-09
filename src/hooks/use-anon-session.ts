"use client";

import { useEffect, useState } from "react";

const SESSION_KEY = "ldp-session";
let cached: string | null = null;

/** Génère un identifiant de session anonyme persistant (localStorage). */
function getOrCreateSession(): string {
  if (cached) return cached;
  if (typeof window === "undefined") return "ssr";
  try {
    let s = localStorage.getItem(SESSION_KEY);
    if (!s) {
      s = `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem(SESSION_KEY, s);
    }
    cached = s;
    return s;
  } catch {
    return "anon";
  }
}

/**
 * Retourne un identifiant de session anonyme stable (par navigateur).
 * Utilisé pour : dédoublonner les favoris et les visites côté admin.
 */
export function useAnonSession(): string {
  const [session, setSession] = useState<string>("ssr");
  useEffect(() => {
    // Lecture du localStorage après montage (évite toute divergence SSR/CSR).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSession(getOrCreateSession());
  }, []);
  return session;
}

export { getOrCreateSession };
