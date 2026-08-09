"use client";

import { useCallback, useSyncExternalStore } from "react";
import { getOrCreateSession } from "./use-anon-session";

const KEY = "ldp-cellier";

// Cache pour que getSnapshot retourne une référence stable (évite boucle infinie)
let cached: string[] = [];
let cachedRaw: string | null = null;

function read(): string[] {
  if (typeof window === "undefined") return cached;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === cachedRaw) return cached; // pas de changement → même référence
    cachedRaw = raw;
    cached = raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    cached = [];
    cachedRaw = null;
  }
  return cached;
}

function write(ids: string[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(ids);
    localStorage.setItem(KEY, raw);
    cachedRaw = raw;
    cached = ids;
    window.dispatchEvent(new Event("ldp-cellier-change"));
  } catch {
    /* ignore */
  }
}

function subscribe(cb: () => void) {
  window.addEventListener("ldp-cellier-change", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("ldp-cellier-change", cb);
    window.removeEventListener("storage", cb);
  };
}

const EMPTY: string[] = [];

/**
 * Synchronise un favori vers la base (pour que l'admin voie les vins aimés).
 * Best-effort : ne bloque jamais l'UI locale. Le favori reste en localStorage
 * même si la base est injoignable.
 */
function syncFavorite(wineId: string, action: "add" | "remove") {
  try {
    const session = getOrCreateSession();
    void fetch("/api/favorites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ wineId, session, action }),
      keepalive: true,
    }).catch(() => {
      /* ignore — la base peut être injoignable */
    });
  } catch {
    /* ignore */
  }
}

/** Hook pour gérer le cellier virtuel (favoris) persisté en localStorage.
 *  Synchronise aussi vers la base (anonyme) pour l'espace admin. */
export function useCellar() {
  const ids = useSyncExternalStore(subscribe, read, () => EMPTY);

  const toggle = useCallback((id: string) => {
    const cur = read();
    const isAdding = !cur.includes(id);
    const next = isAdding ? [...cur, id] : cur.filter((x) => x !== id);
    write(next);
    syncFavorite(id, isAdding ? "add" : "remove");
  }, []);

  const has = useCallback((id: string) => ids.includes(id), [ids]);
  const clear = useCallback(() => write([]), []);

  return { ids, count: ids.length, toggle, has, clear, ready: true };
}
