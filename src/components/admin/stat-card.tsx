"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: number | string;
  icon: LucideIcon;
  hint?: string;
  accent?: boolean;
  loading?: boolean;
}

/** Carte de statistique pour le tableau de bord admin. */
export function StatCard({
  label,
  value,
  icon: Icon,
  hint,
  accent = false,
  loading = false,
}: StatCardProps) {
  return (
    <Card className="bg-card border-border/80 shadow-xs overflow-hidden">
      <CardContent className="p-5 flex items-start gap-4">
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg",
            accent
              ? "bg-[oklch(0.68_0.16_45)] text-[oklch(0.99_0.005_75)]"
              : "bg-muted text-foreground/70"
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {label}
          </p>
          {loading ? (
            <div className="mt-1 h-7 w-16 animate-pulse rounded bg-muted" />
          ) : (
            <p className="mt-0.5 text-2xl font-semibold tabular-nums text-foreground">
              {value}
            </p>
          )}
          {hint && (
            <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
