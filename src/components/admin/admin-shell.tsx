"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Wine,
  Mail,
  Heart,
  BarChart3,
  LogOut,
  ExternalLink,
  Menu,
  Grape,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV: NavItem[] = [
  { href: "/admin/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/admin/wines", label: "Vins", icon: Wine },
  { href: "/admin/messages", label: "Messages", icon: Mail },
  { href: "/admin/favorites", label: "Favoris", icon: Heart },
  { href: "/admin/analytics", label: "Analyse", icon: BarChart3 },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [unread, setUnread] = React.useState<number>(0);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Récupère le nombre de messages non lus (badge nav).
  React.useEffect(() => {
    let cancelled = false;
    const fetchUnread = async () => {
      try {
        const res = await fetch("/api/admin/stats", { cache: "no-store" });
        const data = (await res.json().catch(() => null)) as
          | { ok: boolean; unreadMessages?: number }
          | null;
        if (!cancelled && data?.ok) {
          setUnread(data.unreadMessages ?? 0);
        }
      } catch {
        /* silencieux */
      }
    };
    void fetchUnread();
    // Re-poll léger toutes les 60 s.
    const t = setInterval(fetchUnread, 60_000);
    return () => {
      cancelled = true;
      clearInterval(t);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch {
      /* ignore */
    }
    router.push("/admin/login");
    router.refresh();
  };

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  const SidebarInner = (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex items-center gap-2 border-b border-sidebar-border px-5 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[oklch(0.68_0.16_45)] text-[oklch(0.99_0.005_75)]">
          <Grape className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-sidebar-foreground">
            Hauts de Palette
          </p>
          <p className="truncate text-xs text-muted-foreground">
            Espace administration
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {NAV.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-[oklch(0.68_0.16_45)]/10 text-[oklch(0.55_0.16_45)]"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  active ? "text-[oklch(0.55_0.16_45)]" : "text-muted-foreground group-hover:text-sidebar-accent-foreground"
                )}
              />
              <span className="flex-1">{item.label}</span>
              {item.href === "/admin/messages" && unread > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[oklch(0.68_0.16_45)] px-1.5 text-xs font-semibold text-[oklch(0.99_0.005_75)]">
                  {unread}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="space-y-1 border-t border-sidebar-border p-3">
        <Link
          href="/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          <ExternalLink className="h-4 w-4" />
          Voir le site
        </Link>
        <Button
          variant="ghost"
          onClick={handleLogout}
          className="w-full justify-start gap-3 px-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
        >
          <LogOut className="h-4 w-4" />
          Déconnexion
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[oklch(0.985_0.004_80)]">
      {/* Sidebar desktop */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-sidebar-border bg-sidebar lg:block">
        {SidebarInner}
      </aside>

      {/* Mobile drawer */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetTitle className="sr-only">Navigation administration</SheetTitle>
          {SidebarInner}
        </SheetContent>
      </Sheet>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background/95 px-4 backdrop-blur lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded bg-[oklch(0.68_0.16_45)] text-[oklch(0.99_0.005_75)]">
              <Grape className="h-4 w-4" />
            </div>
            <span className="text-sm font-semibold">Hauts de Palette — Admin</span>
          </div>
        </header>

        {/* Desktop topbar */}
        <header className="sticky top-0 z-30 hidden h-14 items-center justify-between border-b border-border bg-background/95 px-6 backdrop-blur lg:flex">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground">
              Les Hauts de Palette — Administration
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm" className="text-muted-foreground">
              <Link href="/" target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4" />
                Voir le site
              </Link>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="text-muted-foreground hover:text-destructive hover:border-destructive/40"
            >
              <LogOut className="h-4 w-4" />
              Déconnexion
            </Button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
