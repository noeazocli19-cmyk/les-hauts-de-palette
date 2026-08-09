"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ThemeProviderProps } from "next-themes";

/**
 * Fournisseur de thème clair / sombre (next-themes).
 * - attribute="class" : ajoute `.dark` sur <html> pour le thème sombre.
 * - defaultTheme="dark" : le thème cinématique sombre reste l'expérience
 *   signature (la 3D brille dessus), mais l'utilisateur peut basculer.
 * - enableSystem : respecte aussi la préférence système si l'utilisateur
 *   n'a pas choisi explicitement.
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
