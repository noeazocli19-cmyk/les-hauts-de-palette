"use client";

import * as React from "react";
import { Plus, Trash2, Grape } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface BlendPart {
  cepage: string;
  percent: number;
}

interface BlendComposerProps {
  value: BlendPart[];
  onChange: (next: BlendPart[]) => void;
}

/**
 * Compositeur dynamique de cépages : chaque ligne a un nom de cépage
 * et un pourcentage. Indicateur live du total (vert si 100 %, ambre sinon).
 * Met à jour un champ libre `blend` (texte) en synchronisation ascendante
 * via onChange — le parent est responsable de la stringify.
 */
export function BlendComposer({ value, onChange }: BlendComposerProps) {
  const total = value.reduce((sum, p) => sum + (Number(p.percent) || 0), 0);

  const updateRow = (idx: number, patch: Partial<BlendPart>) => {
    const next = value.map((p, i) => (i === idx ? { ...p, ...patch } : p));
    onChange(next);
  };
  const removeRow = (idx: number) => {
    onChange(value.filter((_, i) => i !== idx));
  };
  const addRow = () => {
    onChange([...value, { cepage: "", percent: 0 }]);
  };

  const pctComplete = total === 100;

  return (
    <div className="space-y-3 rounded-lg border border-border bg-muted/40 p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Grape className="h-4 w-4 text-[oklch(0.68_0.16_45)]" />
          Cépages
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums",
            pctComplete
              ? "bg-emerald-100 text-emerald-700"
              : total > 100
                ? "bg-rose-100 text-rose-700"
                : "bg-amber-100 text-amber-700"
          )}
        >
          Total : {total} %
        </span>
      </div>

      {value.length === 0 ? (
        <p className="text-xs text-muted-foreground italic">
          Aucun cépage renseigné. Cliquez sur « Ajouter un cépage » pour
          composer l&apos;assemblage.
        </p>
      ) : (
        <div className="space-y-2">
          {value.map((part, idx) => (
            <div
              key={idx}
              className="grid grid-cols-[1fr_96px_36px] items-center gap-2"
            >
              <div className="space-y-1">
                <Label htmlFor={`cepage-${idx}`} className="sr-only">
                  Cépage
                </Label>
                <Input
                  id={`cepage-${idx}`}
                  placeholder="Merlot, Cabernet Sauvignon…"
                  value={part.cepage}
                  onChange={(e) =>
                    updateRow(idx, { cepage: e.target.value })
                  }
                  className="bg-background"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor={`pct-${idx}`} className="sr-only">
                  Pourcentage
                </Label>
                <div className="relative">
                  <Input
                    id={`pct-${idx}`}
                    type="number"
                    min={0}
                    max={100}
                    step={1}
                    placeholder="0"
                    value={part.percent === 0 ? "" : part.percent}
                    onChange={(e) =>
                      updateRow(idx, {
                        percent: Number(e.target.value) || 0,
                      })
                    }
                    className="bg-background pr-7 tabular-nums"
                  />
                  <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                    %
                  </span>
                </div>
              </div>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                onClick={() => removeRow(idx)}
                aria-label="Supprimer ce cépage"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <Button
        type="button"
        size="sm"
        variant="outline"
        onClick={addRow}
        className="border-dashed"
      >
        <Plus className="h-4 w-4" />
        Ajouter un cépage
      </Button>
    </div>
  );
}

/** Construit le texte d'assemblage à partir des parts de cépage. */
export function buildBlendString(parts: BlendPart[]): string {
  const valid = parts.filter((p) => p.cepage.trim() && p.percent > 0);
  if (valid.length === 0) return "";
  return valid
    .sort((a, b) => b.percent - a.percent)
    .map((p) => `${p.percent}% ${p.cepage.trim()}`)
    .join(", ");
}
