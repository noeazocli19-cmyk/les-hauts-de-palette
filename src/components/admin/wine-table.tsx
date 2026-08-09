"use client";

import * as React from "react";
import { Pencil, Trash2, Heart, Star, StarOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import { categoryColor, type DbWine } from "./types";

interface WineTableProps {
  wines: DbWine[];
  loading: boolean;
  onEdit: (wine: DbWine) => void;
  onDelete: (wine: DbWine) => void;
  onToggleFeatured?: (wine: DbWine) => void;
}

export function WineTable({
  wines,
  loading,
  onEdit,
  onDelete,
  onToggleFeatured,
}: WineTableProps) {
  if (loading) {
    return (
      <div className="rounded-lg border border-border bg-card">
        <div className="space-y-2 p-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-12 w-full animate-pulse rounded bg-muted"
            />
          ))}
        </div>
      </div>
    );
  }

  if (wines.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-card p-10 text-center">
        <p className="text-sm text-muted-foreground">
          Aucun vin trouvé. Cliquez sur « Ajouter un vin » pour commencer.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <TableHead className="w-14 pl-3">Image</TableHead>
            <TableHead>Nom</TableHead>
            <TableHead className="hidden md:table-cell">Château</TableHead>
            <TableHead>Couleur</TableHead>
            <TableHead className="hidden lg:table-cell">AOC</TableHead>
            <TableHead className="text-right">Prix</TableHead>
            <TableHead className="hidden sm:table-cell text-center">
              <span className="inline-flex items-center gap-1">
                <Heart className="h-3.5 w-3.5" /> Fav.
              </span>
            </TableHead>
            <TableHead className="text-center">À la une</TableHead>
            <TableHead className="text-right pr-3">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {wines.map((w) => {
            const favCount = w._count?.favorites ?? 0;
            return (
              <TableRow key={w.id}>
                <TableCell className="pl-3">
                  <div className="flex h-14 w-9 items-center justify-center overflow-hidden rounded bg-muted">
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
                </TableCell>
                <TableCell>
                  <div className="font-medium text-foreground">{w.name}</div>
                  <div className="text-xs text-muted-foreground md:hidden">
                    {w.chateau}
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground">
                  {w.chateau}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className="gap-1.5 font-normal bg-background"
                  >
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ background: categoryColor(w.category) }}
                      aria-hidden
                    />
                    {w.category}
                  </Badge>
                </TableCell>
                <TableCell className="hidden lg:table-cell text-muted-foreground">
                  {w.aoc}
                </TableCell>
                <TableCell className="text-right font-medium tabular-nums">
                  {w.price.toLocaleString("fr-FR", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}{" "}
                  €
                </TableCell>
                <TableCell className="hidden sm:table-cell text-center">
                  <span className="inline-flex items-center gap-1 tabular-nums text-muted-foreground">
                    <Heart className="h-3.5 w-3.5 text-[oklch(0.68_0.16_45)]" />
                    {favCount}
                  </span>
                </TableCell>
                <TableCell className="text-center">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "h-7 w-7",
                      w.featured
                        ? "text-[oklch(0.68_0.16_45)]"
                        : "text-muted-foreground/50 hover:text-foreground"
                    )}
                    onClick={() => onToggleFeatured?.(w)}
                    aria-label={
                      w.featured
                        ? "Retirer de la une"
                        : "Mettre à la une"
                    }
                    title={
                      w.featured
                        ? "Retirer de la une"
                        : "Mettre à la une"
                    }
                  >
                    {w.featured ? (
                      <Star className="h-4 w-4 fill-current" />
                    ) : (
                      <StarOff className="h-4 w-4" />
                    )}
                  </Button>
                </TableCell>
                <TableCell className="text-right pr-3">
                  <div className="inline-flex items-center gap-1">
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7 text-muted-foreground hover:text-foreground"
                      onClick={() => onEdit(w)}
                      aria-label="Modifier ce vin"
                      title="Modifier"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                          aria-label="Supprimer ce vin"
                          title="Supprimer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            Supprimer « {w.name} » ?
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            Cette action est irréversible. Le vin sera
                            définitivement retiré du catalogue et de la
                            base de données.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Annuler</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => onDelete(w)}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Supprimer
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
