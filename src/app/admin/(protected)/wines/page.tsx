"use client";

import * as React from "react";
import { toast } from "sonner";
import { Plus, Search, Wine as WineIcon, AlertTriangle, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { WineTable } from "@/components/admin/wine-table";
import { WineForm } from "@/components/admin/wine-form";
import {
  WINE_CATEGORIES,
  type DbWine,
  type WineCategory,
} from "@/components/admin/types";

interface WinesListResponse {
  ok: boolean;
  error?: string;
  wines: DbWine[];
}

export default function AdminWinesPage() {
  const [wines, setWines] = React.useState<DbWine[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [dbAvailable, setDbAvailable] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState<WineCategory | "all">("all");

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<DbWine | null>(null);

  const fetchWines = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/wines", { cache: "no-store" });
      const data = (await res.json().catch(() => null)) as WinesListResponse | null;
      if (data) {
        setWines(data.wines ?? []);
        setDbAvailable(data.ok);
        if (!data.ok && data.error) {
          setError(data.error);
        }
      } else {
        setDbAvailable(false);
      }
    } catch {
      setDbAvailable(false);
      setError("Erreur réseau.");
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void fetchWines();
  }, [fetchWines]);

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return wines.filter((w) => {
      if (category !== "all" && w.category !== category) return false;
      if (!q) return true;
      return (
        w.name.toLowerCase().includes(q) ||
        w.chateau.toLowerCase().includes(q) ||
        w.aoc.toLowerCase().includes(q)
      );
    });
  }, [wines, search, category]);

  const openCreate = () => {
    setEditing(null);
    setDialogOpen(true);
  };
  const openEdit = (w: DbWine) => {
    setEditing(w);
    setDialogOpen(true);
  };

  const handleDelete = async (w: DbWine) => {
    try {
      const res = await fetch(`/api/admin/wines/${w.id}`, {
        method: "DELETE",
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: boolean; error?: string }
        | null;
      if (data?.ok) {
        toast.success(`« ${w.name} » supprimé.`);
        await fetchWines();
      } else {
        toast.error(data?.error ?? "Échec de la suppression.");
      }
    } catch {
      toast.error("Erreur réseau.");
    }
  };

  const handleToggleFeatured = async (w: DbWine) => {
    // Optimistic.
    const prev = wines;
    setWines((list) =>
      list.map((x) =>
        x.id === w.id ? { ...x, featured: !x.featured } : x
      )
    );
    try {
      const res = await fetch(`/api/admin/wines/${w.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ featured: !w.featured }),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: boolean; error?: string }
        | null;
      if (!data?.ok) {
        setWines(prev);
        toast.error(data?.error ?? "Échec de la mise à jour.");
      } else {
        toast.success(
          w.featured
            ? "Retiré de la sélection d'accueil."
            : "Mis en avant sur l'accueil."
        );
      }
    } catch {
      setWines(prev);
      toast.error("Erreur réseau.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Gestion des vins
          </h1>
          <p className="text-sm text-muted-foreground">
            {wines.length} cuvée{wines.length > 1 ? "s" : ""} au catalogue.
          </p>
        </div>
        <Button
          onClick={openCreate}
          disabled={!dbAvailable}
          className="bg-[oklch(0.68_0.16_45)] text-[oklch(0.99_0.005_75)] hover:bg-[oklch(0.62_0.16_45)]"
        >
          <Plus className="h-4 w-4" />
          Ajouter un vin
        </Button>
      </div>

      {/* DB banner */}
      {!dbAvailable && (
        <div className="flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p className="font-medium">Base de données non configurée</p>
            <p>
              Connectez votre base Neon (<code className="rounded bg-amber-100 px-1 py-0.5 text-[11px]">DATABASE_URL</code>) pour gérer les vins. L&apos;ajout et la modification sont désactivés tant que la base est injoignable.
            </p>
            {error && (
              <p className="mt-1 text-xs opacity-70">Détail : {error}</p>
            )}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1 space-y-1.5">
          <Label htmlFor="search" className="sr-only">
            Rechercher
          </Label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher par nom, château, AOC…"
              className="pl-9 pr-9"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
                aria-label="Effacer la recherche"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
        <div className="space-y-1.5 sm:w-52">
          <Label htmlFor="cat" className="sr-only">
            Couleur
          </Label>
          <Select
            value={category}
            onValueChange={(v) => setCategory(v as WineCategory | "all")}
          >
            <SelectTrigger id="cat" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les couleurs</SelectItem>
              {WINE_CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 && !loading && search && (
        <p className="text-sm text-muted-foreground">
          Aucun vin ne correspond à votre recherche.
        </p>
      )}
      <WineTable
        wines={filtered}
        loading={loading}
        onEdit={openEdit}
        onDelete={handleDelete}
        onToggleFeatured={handleToggleFeatured}
      />

      {/* Form Dialog (création / édition) */}
      <Dialog
        open={dialogOpen}
        onOpenChange={(o) => {
          setDialogOpen(o);
          if (!o) setEditing(null);
        }}
      >
        <DialogContent className="sm:max-w-2xl lg:max-w-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <WineIcon className="h-5 w-5 text-[oklch(0.68_0.16_45)]" />
              {editing ? "Modifier le vin" : "Ajouter un vin"}
            </DialogTitle>
            <DialogDescription>
              {editing
                ? `Mettez à jour les informations de « ${editing.name} ».`
                : "Renseignez les informations du nouveau vin."}
            </DialogDescription>
          </DialogHeader>
          <WineForm
            key={editing?.id ?? "new"}
            wine={editing}
            onSuccess={() => {
              setDialogOpen(false);
              setEditing(null);
              void fetchWines();
            }}
            onCancel={() => {
              setDialogOpen(false);
              setEditing(null);
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
