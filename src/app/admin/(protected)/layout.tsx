import { isAuthenticated } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";

/**
 * Layout des routes protégées de l'admin (sous le route group `(protected)`).
 * Garde d'auth : redirige vers /admin/login si non authentifié.
 * Le route group n'impacte pas l'URL : /admin/dashboard, /admin/wines, etc.
 */
export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authed = await isAuthenticated();
  if (!authed) {
    redirect("/admin/login");
  }
  return <AdminShell>{children}</AdminShell>;
}
