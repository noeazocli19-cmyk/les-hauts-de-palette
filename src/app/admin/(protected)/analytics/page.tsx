"use client";

import * as React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { Eye, Users, Loader2, BarChart3 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  type AnalyticsResponse,
  pageLabel,
} from "@/components/admin/types";

const PERIODS: { label: string; value: number }[] = [
  { label: "7 jours", value: 7 },
  { label: "30 jours", value: 30 },
  { label: "90 jours", value: 90 },
];

const TERRA = "oklch(0.68 0.16 45)";

export default function AdminAnalyticsPage() {
  const [days, setDays] = React.useState(30);
  const [data, setData] = React.useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let cancelled = false;
    setLoading(true);
    (async () => {
      try {
        const res = await fetch(`/api/admin/analytics?days=${days}`, {
          cache: "no-store",
        });
        const json = (await res.json().catch(() => null)) as AnalyticsResponse | null;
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
  }, [days]);

  const total = data?.total ?? 0;
  const uniqueVisitors = data?.uniqueVisitors ?? 0;
  const byPage = data?.byPage ?? [];
  const series = data?.series ?? [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Analyse des visites
          </h1>
          <p className="text-sm text-muted-foreground">
            Trafic du site et pages les plus consultées.
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-1">
          {PERIODS.map((p) => (
            <Button
              key={p.value}
              size="sm"
              variant={days === p.value ? "default" : "ghost"}
              onClick={() => setDays(p.value)}
              className={
                days === p.value
                  ? "bg-[oklch(0.68_0.16_45)] text-[oklch(0.99_0.005_75)] hover:bg-[oklch(0.62_0.16_45)]"
                  : "text-muted-foreground"
              }
            >
              {p.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <Card className="border-border/80">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Eye className="h-4 w-4" />
              <span className="text-xs font-medium uppercase tracking-wide">
                Visites
              </span>
            </div>
            <p className="mt-1 text-3xl font-semibold tabular-nums">
              {loading ? "…" : total}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Sur les {days} derniers jours
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/80">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="h-4 w-4" />
              <span className="text-xs font-medium uppercase tracking-wide">
                Visiteurs uniques
              </span>
            </div>
            <p className="mt-1 text-3xl font-semibold tabular-nums">
              {loading ? "…" : uniqueVisitors}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Sessions distinctes
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/80 col-span-2 lg:col-span-1">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 text-muted-foreground">
              <BarChart3 className="h-4 w-4" />
              <span className="text-xs font-medium uppercase tracking-wide">
                Pages consultées
              </span>
            </div>
            <p className="mt-1 text-3xl font-semibold tabular-nums">
              {loading ? "…" : byPage.length}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Pages distinctes sur la période
            </p>
          </CardContent>
        </Card>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-muted-foreground">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Chargement des données…
        </div>
      ) : total === 0 && byPage.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border bg-card p-12 text-center">
          <BarChart3 className="mx-auto h-8 w-8 text-muted-foreground/40" />
          <p className="mt-3 text-sm text-muted-foreground">
            Aucune visite enregistrée.
          </p>
          <p className="mt-1 text-xs text-muted-foreground/70">
            Les visites sont comptabilisées automatiquement quand des visiteurs parcourent le site.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Chart 7-day */}
          <Card className="border-border/80 lg:col-span-1">
            <CardContent className="p-5">
              <p className="text-sm font-medium text-foreground">
                Visites — 7 derniers jours
              </p>
              <p className="mb-4 text-xs text-muted-foreground">
                Évolution quotidienne du nombre de visites.
              </p>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={series}
                    margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="visitsGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={TERRA} stopOpacity={0.35} />
                        <stop offset="95%" stopColor={TERRA} stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.90 0.008 60)" vertical={false} />
                    <XAxis
                      dataKey="label"
                      tick={{ fontSize: 11, fill: "oklch(0.52 0.012 70)" }}
                      tickLine={false}
                      axisLine={{ stroke: "oklch(0.90 0.008 60)" }}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: "oklch(0.52 0.012 70)" }}
                      tickLine={false}
                      axisLine={false}
                      allowDecimals={false}
                      width={36}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "white",
                        border: "1px solid oklch(0.90 0.008 60)",
                        borderRadius: 6,
                        fontSize: 12,
                      }}
                      labelStyle={{ color: "oklch(0.22 0.02 50)", fontWeight: 600 }}
                      formatter={(v: number) => [`${v} visite${v > 1 ? "s" : ""}`, "Visites"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="count"
                      stroke={TERRA}
                      strokeWidth={2}
                      fill="url(#visitsGrad)"
                      dot={{ r: 3, fill: TERRA, strokeWidth: 0 }}
                      activeDot={{ r: 5 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Chart top pages */}
          <Card className="border-border/80 lg:col-span-1">
            <CardContent className="p-5">
              <p className="text-sm font-medium text-foreground">
                Top pages consultées
              </p>
              <p className="mb-4 text-xs text-muted-foreground">
                Nombre de visites par page sur la période.
              </p>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={byPage
                      .slice(0, 8)
                      .map((p) => ({ ...p, label: pageLabel(p.page) }))}
                    layout="vertical"
                    margin={{ top: 0, right: 16, left: 8, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.90 0.008 60)" horizontal={false} />
                    <XAxis
                      type="number"
                      tick={{ fontSize: 11, fill: "oklch(0.52 0.012 70)" }}
                      tickLine={false}
                      axisLine={{ stroke: "oklch(0.90 0.008 60)" }}
                      allowDecimals={false}
                    />
                    <YAxis
                      type="category"
                      dataKey="label"
                      tick={{ fontSize: 11, fill: "oklch(0.22 0.02 50)" }}
                      tickLine={false}
                      axisLine={false}
                      width={88}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "white",
                        border: "1px solid oklch(0.90 0.008 60)",
                        borderRadius: 6,
                        fontSize: 12,
                      }}
                      cursor={{ fill: "oklch(0.95 0.025 70)" }}
                      formatter={(v: number) => [`${v} visite${v > 1 ? "s" : ""}`, "Visites"]}
                    />
                    <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={18}>
                      {byPage.slice(0, 8).map((_, i) => (
                        <Cell key={i} fill={TERRA} fillOpacity={1 - i * 0.08} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Table by page */}
          <Card className="border-border/80 lg:col-span-2">
            <CardContent className="p-0">
              <div className="border-b border-border p-5">
                <p className="text-sm font-medium text-foreground">
                  Détail par page
                </p>
                <p className="text-xs text-muted-foreground">
                  Toutes les pages visitées sur la période, triées par nombre de visites.
                </p>
              </div>
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    <TableHead className="pl-5">Page</TableHead>
                    <TableHead className="text-right">Visites</TableHead>
                    <TableHead className="text-right pr-5">
                      Visiteurs uniques
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {byPage.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={3} className="py-8 text-center text-muted-foreground">
                        Aucune visite sur la période.
                      </TableCell>
                    </TableRow>
                  ) : (
                    byPage.map((p) => (
                      <TableRow key={p.page}>
                        <TableCell className="pl-5 font-medium text-foreground">
                          {pageLabel(p.page)}
                          <span className="ml-2 text-xs font-normal text-muted-foreground/70">
                            /{p.page}
                          </span>
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {p.count}
                        </TableCell>
                        <TableCell className="text-right pr-5 tabular-nums text-muted-foreground">
                          {p.unique}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
