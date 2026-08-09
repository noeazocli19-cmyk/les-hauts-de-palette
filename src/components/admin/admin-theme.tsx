import * as React from "react";

/**
 * Wrapper qui surcharge localement les variables CSS du design system
 * pour basculer l'espace admin sur un thème CLAIR (le site public est
 * volontairement sombre/cinématique). Posé au plus haut de `app/admin/`,
 * il s'applique à la page de login ET à toutes les pages protégées.
 */
const LIGHT_THEME: React.CSSProperties = {
  ["--background" as string]: "oklch(0.985 0.004 80)",
  ["--foreground" as string]: "oklch(0.22 0.02 50)",
  ["--card" as string]: "oklch(1 0 0)",
  ["--card-foreground" as string]: "oklch(0.22 0.02 50)",
  ["--popover" as string]: "oklch(1 0 0)",
  ["--popover-foreground" as string]: "oklch(0.22 0.02 50)",
  ["--primary" as string]: "oklch(0.68 0.16 45)",
  ["--primary-foreground" as string]: "oklch(0.99 0.005 75)",
  ["--secondary" as string]: "oklch(0.96 0.006 80)",
  ["--secondary-foreground" as string]: "oklch(0.25 0.02 50)",
  ["--muted" as string]: "oklch(0.96 0.006 80)",
  ["--muted-foreground" as string]: "oklch(0.52 0.012 70)",
  ["--accent" as string]: "oklch(0.95 0.025 70)",
  ["--accent-foreground" as string]: "oklch(0.25 0.02 50)",
  ["--destructive" as string]: "oklch(0.58 0.24 27)",
  ["--destructive-foreground" as string]: "oklch(0.99 0.005 75)",
  ["--border" as string]: "oklch(0.90 0.008 60)",
  ["--input" as string]: "oklch(0.92 0.008 60)",
  ["--ring" as string]: "oklch(0.68 0.16 45)",
  ["--sidebar" as string]: "oklch(0.99 0.004 80)",
  ["--sidebar-foreground" as string]: "oklch(0.25 0.02 50)",
  ["--sidebar-primary" as string]: "oklch(0.68 0.16 45)",
  ["--sidebar-primary-foreground" as string]: "oklch(0.99 0.005 75)",
  ["--sidebar-accent" as string]: "oklch(0.95 0.025 70)",
  ["--sidebar-accent-foreground" as string]: "oklch(0.25 0.02 50)",
  ["--sidebar-border" as string]: "oklch(0.90 0.008 60)",
  ["--sidebar-ring" as string]: "oklch(0.68 0.16 45)",
  ["--terra" as string]: "oklch(0.68 0.16 45)",
  ["--cream" as string]: "oklch(0.985 0.004 80)",
  colorScheme: "light",
};

export function AdminTheme({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={LIGHT_THEME}
      className="min-h-screen bg-[oklch(0.985_0.004_80)] text-[oklch(0.22_0.02_50)]"
    >
      {children}
    </div>
  );
}
