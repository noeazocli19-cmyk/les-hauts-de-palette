"use client";

import { useEffect, useState } from "react";
import { wines as staticWines, type Wine } from "@/data/wines";
import { dbWineToWine, type DbWine } from "@/lib/wine-mapper";

interface UseWinesResult {
  wines: Wine[];
  loading: boolean;
  /** true si la base n'est pas configurée / injoignable → on utilise les données statiques. */
  fallback: boolean;
}

/**
 * Charge le catalogue des vins depuis l'API (/api/wines).
 * Si la base n'est pas configurée ou injoignable, retombe sur le catalogue
 * statique authentique (26 cuvées + coffret) — le site reste fonctionnel.
 */
export function useWines(): UseWinesResult {
  const [data, setData] = useState<Wine[]>(staticWines);
  const [loading, setLoading] = useState(true);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/wines", { cache: "no-store" });
        const json = await res.json();
        if (cancelled) return;
        if (json.ok && Array.isArray(json.wines) && json.wines.length > 0) {
          setData(json.wines.map(dbWineToWine));
          setFallback(false);
        } else {
          // Base vide ou injoignable → catalogue statique
          setData(staticWines);
          setFallback(true);
        }
      } catch {
        if (!cancelled) {
          setData(staticWines);
          setFallback(true);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { wines: data, loading, fallback };
}
