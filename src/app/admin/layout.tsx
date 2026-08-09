import * as React from "react";
import { AdminTheme } from "@/components/admin/admin-theme";
import { Toaster as SonnerToaster } from "sonner";

/**
 * Layout racine de l'espace admin.
 * - Ne pose PAS de garde d'auth ici (la page /admin/login doit rester publique).
 * - Surcharge les variables CSS du design system pour basculer sur un thème
 *   clair (le site public est volontairement sombre/cinématique).
 * - Monte le Toaster sonner pour les notifications.
 */
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminTheme>
      {children}
      <SonnerToaster
        position="top-right"
        richColors
        closeButton
        toastOptions={{
          style: {
            background: "oklch(1 0 0)",
            color: "oklch(0.22 0.02 50)",
            border: "1px solid oklch(0.90 0.008 60)",
          },
        }}
      />
    </AdminTheme>
  );
}
