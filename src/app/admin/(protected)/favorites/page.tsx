"use client";

import * as React from "react";
import { Heart, Loader2 } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { categoryColor, type TopWine } from "@/components/admin/types";

interface FavoritesResponse {
  ok: boolean;
  error?: string;
  total: number;
  uniqueVisitors: number;
  wines: TopWine[];
}

export default function AdminFavoritesPage() {
  const [data, setData] = React.useState<FavoritesResponse | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/admin/favorites", { cache: "no-store" });
        const json = (await res.json().catch(() => null)) as FavoritesResponse | null;
        if (!cancelled && json) setData(json);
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

  const wines = data?.wines ?? [];
  const maxCount = wines.reduce((m, w) => Math.max(m, w.count), 0);
  const total = data?.total ?? 0;
  const uniqueVisitors = data?.uniqueVisitors ?? 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Vins favoris
        </h1>
        <p className="text-sm text-muted-foreground">
          Vins les plus ajoutés au cellier par les visiteurs.
        </p>
      </div>

      {/* Stats résumé */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <Card className="border-border/80">
          <CardContent className="p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Total favoris
            </p>
            <p className="mt-1 text-3xl font-semibold tabular-nums">
              {loading ? "…" : total}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Ajouts cumulés au cellier
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/80">
          <CardContent className="p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Visiteurs uniques
            </p>
            <p className="mt-1 text-3xl font-semibold tabular-nums">
              {loading ? "…" : uniqueVisitors}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Visiteurs ayant ajouté au moins 1 favori
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/80 col-span-2 lg:col-span-1">
          <CardContent className="p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Cuvées distinctes
            </p>
            <p className="mt-1 text-3xl font-semibold tabular-nums">
              {loading ? "…" : wines.length}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Vins ayant au moins 1 favori
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Ranked list */}
      {loading ? (
        <div className="flex items-center justify-center py-16 text-muted-foreground">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Chargement…
        </div>
      ) : wines.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border bg-card p-12 text-center">
          <Heart className="mx-auto h-8 w-8 text-muted-foreground/40" />
          <p className="mt-3 text-sm text-muted-foreground">
            Aucun favori enregistré pour le moment.
          </p>
          <p className="mt-1 text-xs text-muted-foreground/70">
            Les favoris apparaissent quand les visiteurs ajoutent des vins à leur cellier.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {wines.map((w, idx) => {
            const ratio = maxCount > 0 ? w.count / maxCount : 0;
            return (
              <Card key={w.id} className="border-border/80">
                <CardContent className="flex items-center gap-4 p-3 sm:p-4">
                  {/* Rank */}
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold tabular-nums text-muted-foreground">
                    {idx + 1}
                  </div>

                  {/* Image */}
                  <div className="flex h-14 w-9 shrink-0 items-center justify-center overflow-hidden rounded bg-muted">
                    {w.image ? (
                      <img
                        src={w.image}
                        alt={w.name}
                        className="h-full w-full object-contain"
                        loading="lazy"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.visibility = "hidden";
                        }}
                      />
                    ) : null}
                  </div>

                  {/* Info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <p className="truncate text-sm font-medium text-foreground">
                        {w.name}
                      </p>
                      <Badge
                        variant="outline"
                        className="gap-1.5 bg-background text-[10px] font-normal"
                      >
                        <span
                          className="inline-block h-2 w-2 rounded-full"
                          style={{ background: categoryColor(w.category) }}
                          aria-hidden
                        />
                        {w.category}
                      </Badge>
                    </div>
                    <p className="truncate text-xs text-muted-foreground">
                      {w.chateau} · {w.aoc}
                    </p>
                    {/* Bar */}
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-[oklch(0.68_0.16_45)]"
                        style={{ width: `${Math.max(4, ratio * 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Count */}
                  <div className="flex shrink-0 items-center gap-1.5 text-right">
                    <Heart className="h-4 w-4 fill-[oklch(0.68_0.16_45)] text-[oklch(0.68_0.16_45)]" />
                    <span className="text-lg font-semibold tabular-nums">
                      {w.count}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
