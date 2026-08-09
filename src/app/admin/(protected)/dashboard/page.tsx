"use client";

import * as React from "react";
import Link from "next/link";
import {
  Wine,
  Mail,
  Heart,
  Eye,
  Users,
  Plus,
  Inbox,
  CircleDot,
  AlertTriangle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { StatCard } from "@/components/admin/stat-card";
import type { StatsResponse } from "@/components/admin/types";

export default function DashboardPage() {
  const [stats, setStats] = React.useState<StatsResponse | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/admin/stats", { cache: "no-store" });
        const data = (await res.json().catch(() => null)) as StatsResponse | null;
        if (!cancelled && data) {
          setStats(data);
        }
      } catch {
        /* silencieux */
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const dbAvailable = stats?.dbAvailable ?? false;
  const unread = stats?.unreadMessages ?? 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Tableau de bord
          </h1>
          <p className="text-sm text-muted-foreground">
            Vue d&apos;ensemble de l&apos;activité du site.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href="/admin/messages">
              <Inbox className="h-4 w-4" />
              Voir les messages
            </Link>
          </Button>
          <Button asChild size="sm" className="bg-[oklch(0.68_0.16_45)] text-[oklch(0.99_0.005_75)] hover:bg-[oklch(0.62_0.16_45)]">
            <Link href="/admin/wines">
              <Plus className="h-4 w-4" />
              Ajouter un vin
            </Link>
          </Button>
        </div>
      </div>

      {/* DB status */}
      <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3">
        <CircleDot
          className={
            dbAvailable
              ? "h-4 w-4 text-emerald-600"
              : "h-4 w-4 text-amber-600"
          }
        />
        <div className="flex-1 text-sm">
          <span className="font-medium">Base de données : </span>
          {dbAvailable ? (
            <span className="text-emerald-700">Connectée</span>
          ) : (
            <span className="text-amber-700">
              Non configurée — définissez la variable <code className="mx-1 rounded bg-muted px-1 py-0.5 text-[11px]">DATABASE_URL</code> (Neon) pour activer la persistance.
            </span>
          )}
        </div>
        {!dbAvailable && (
          <AlertTriangle className="h-4 w-4 text-amber-600" />
        )}
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Vins"
          value={stats?.wines ?? 0}
          icon={Wine}
          loading={loading}
        />
        <StatCard
          label="Messages non lus"
          value={unread}
          icon={Mail}
          accent={unread > 0}
          loading={loading}
          hint={stats ? `${stats.messages} au total` : undefined}
        />
        <StatCard
          label="Favoris"
          value={stats?.favorites ?? 0}
          icon={Heart}
          loading={loading}
          hint={
            stats ? `${stats.uniqueFavoriters} visiteurs uniques` : undefined
          }
        />
        <StatCard
          label="Visites"
          value={stats?.visits ?? 0}
          icon={Eye}
          loading={loading}
          hint={
            stats ? `${stats.uniqueVisitors} visiteurs uniques` : undefined
          }
        />
      </div>

      {/* Newsletter card — largeur pleine */}
      <Card className="border-border/80">
        <CardContent className="flex items-center gap-4 p-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground/70">
            <Users className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Abonnés newsletter
            </p>
            <p className="text-2xl font-semibold tabular-nums">
              {loading ? "…" : stats?.newsletter ?? 0}
            </p>
          </div>
          <p className="max-w-xs text-right text-xs text-muted-foreground">
            Visiteurs ayant laissé leur email via le formulaire newsletter du
            site public.
          </p>
        </CardContent>
      </Card>

      {/* Quick actions grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <QuickAction
          href="/admin/wines"
          title="Gérer les vins"
          desc="Ajoutez, modifiez ou supprimez des cuvées du catalogue."
          icon={Wine}
        />
        <QuickAction
          href="/admin/messages"
          title="Lire les messages"
          desc={`${unread} message(s) non lu(s) dans la boîte de réception.`}
          icon={Mail}
        />
        <QuickAction
          href="/admin/analytics"
          title="Analyser les visites"
          desc="Consultez les pages les plus consultées et l'audience."
          icon={Eye}
        />
      </div>
    </div>
  );
}

function QuickAction({
  href,
  title,
  desc,
  icon: Icon,
}: {
  href: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Link
      href={href}
      className="group flex items-start gap-4 rounded-lg border border-border bg-card p-5 transition-all hover:border-[oklch(0.68_0.16_45)]/40 hover:shadow-md"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[oklch(0.68_0.16_45)]/10 text-[oklch(0.55_0.16_45)] transition-colors group-hover:bg-[oklch(0.68_0.16_45)] group-hover:text-[oklch(0.99_0.005_75)]">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="font-medium text-foreground">{title}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">{desc}</p>
      </div>
    </Link>
  );
}
