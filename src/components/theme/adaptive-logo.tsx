"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

/**
 * Logo adaptatif : affiche le logo noir sur fond clair, blanc sur fond sombre.
 * - Sur fond sombre (navbar transparente sur hero sombre, footer sombre…) → logo-blanc.
 * - Sur fond clair (navbar glass claire…) → logo-noir.
 *
 * `force` permet de forcer une variante ("blanc" | "noir") quand la surface
 * est connue (ex. footer toujours sombre → force="blanc").
 */
export function AdaptiveLogo({
  className = "",
  force,
  alt = "Les Hauts de Palette",
}: {
  className?: string;
  force?: "blanc" | "noir";
  alt?: string;
}) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- standard next-themes mount gate to avoid hydration mismatch
  useEffect(() => setMounted(true), []);

  const dark =
    force === "blanc" ? true : force === "noir" ? false : resolvedTheme === "dark";

  // Avant le montage, on évite un clignotement en choisissant selon le thème
  // par défaut (sombre) — le script no-flash pose déjà `.dark` si besoin.
  const src = !mounted || dark ? "/ldp/logo-blanc.svg" : "/ldp/logo-noir.svg";

  return <img src={src} alt={alt} className={className} draggable={false} />;
}
