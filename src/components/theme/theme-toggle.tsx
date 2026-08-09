"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

/**
 * Bouton de bascule clair / sombre.
 * Montre une icône Soleil en mode sombre (cliquer → clair)
 * et Lune en mode clair (cliquer → sombre).
 * Évite le clignotement d'hydratation en attendant le montage.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- standard next-themes mount gate to avoid hydration mismatch
  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? "Passer en thème clair" : "Passer en thème sombre"}
      title={isDark ? "Thème clair" : "Thème sombre"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`relative inline-flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-300 ${className} ${
        isDark
          ? "border-cream/20 text-cream/80 hover:text-[var(--terra)] hover:border-[var(--terra)]/50"
          : "border-foreground/20 text-foreground/80 hover:text-[var(--terra)] hover:border-[var(--terra)]/50"
      }`}
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        )
      ) : (
        <span className="block h-4 w-4" />
      )}
    </button>
  );
}
