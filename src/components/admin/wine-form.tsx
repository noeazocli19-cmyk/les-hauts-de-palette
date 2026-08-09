"use client";

import * as React from "react";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";

import { ImageUploader } from "./image-uploader";
import { BlendComposer, buildBlendString, type BlendPart } from "./blend-composer";
import {
  WINE_CATEGORIES,
  type DbWine,
  type WineCategory,
} from "./types";
import { cn } from "@/lib/utils";

interface WineFormProps {
  /** Vin existant à éditer, ou null pour une création. */
  wine: DbWine | null;
  /** Appelé après création/édition réussie (le parent rafraîchit la liste). */
  onSuccess?: () => void;
  /** Appelé pour fermer le dialogue parent. */
  onCancel?: () => void;
}

interface FormState {
  name: string;
  chateau: string;
  category: WineCategory;
  aoc: string;
  price: string;
  description: string;
  image: string;
  blend: string;
  blendParts: BlendPart[];
  millesime: string;
  alcool: string;
  temperature: string;
  garde: string;
  degOeil: string;
  degNez: string;
  degBouche: string;
  accords: string;
  featured: boolean;
}

function fromWine(wine: DbWine | null): FormState {
  if (!wine) {
    return {
      name: "",
      chateau: "",
      category: "Rouge",
      aoc: "",
      price: "",
      description: "",
      image: "",
      blend: "",
      blendParts: [],
      millesime: "",
      alcool: "",
      temperature: "",
      garde: "",
      degOeil: "",
      degNez: "",
      degBouche: "",
      accords: "",
      featured: false,
    };
  }
  return {
    name: wine.name ?? "",
    chateau: wine.chateau ?? "",
    category: (wine.category as WineCategory) || "Rouge",
    aoc: wine.aoc ?? "",
    price: wine.price != null ? String(wine.price) : "",
    description: wine.description ?? "",
    image: wine.image ?? "",
    blend: wine.blend ?? "",
    blendParts: Array.isArray(wine.blendParts)
      ? (wine.blendParts as BlendPart[])
      : [],
    millesime: wine.millesime ?? "",
    alcool: wine.alcool ?? "",
    temperature: wine.temperature ?? "",
    garde: wine.garde ?? "",
    degOeil: wine.degOeil ?? "",
    degNez: wine.degNez ?? "",
    degBouche: wine.degBouche ?? "",
    accords: Array.isArray(wine.accords) ? wine.accords.join(", ") : "",
    featured: Boolean(wine.featured),
  };
}

export function WineForm({ wine, onSuccess, onCancel }: WineFormProps) {
  const [state, setState] = React.useState<FormState>(() => fromWine(wine));
  const [saving, setSaving] = React.useState(false);
  const [detailOpen, setDetailOpen] = React.useState(false);

  // Re-sync quand le vin édité change (ouverture dialogue édition).
  React.useEffect(() => {
    setState(fromWine(wine));
  }, [wine]);

  const set = <K extends keyof FormState>(key: K, val: FormState[K]) => {
    setState((s) => ({ ...s, [key]: val }));
  };

  // Pré-remplit le château avec le nom si vide quand on quitte le champ nom.
  const handleNameBlur = () => {
    if (!state.chateau.trim() && state.name.trim()) {
      set("chateau", state.name);
    }
  };

  // Quand on compose les cépages, on resynchronise le champ blend (texte)
  // SAUF si l'utilisateur l'a édité manuellement.
  const blendTouchedRef = React.useRef(false);
  const handleBlendPartsChange = (next: BlendPart[]) => {
    set("blendParts", next);
    if (!blendTouchedRef.current) {
      set("blend", buildBlendString(next));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;

    if (!state.name.trim()) {
      toast.error("Le nom du vin est requis.");
      return;
    }
    if (!state.aoc.trim()) {
      toast.error("L'appellation est requise.");
      return;
    }
    if (state.price === "" || Number.isNaN(Number(state.price))) {
      toast.error("Le prix doit être un nombre valide.");
      return;
    }

    const payload = {
      name: state.name.trim(),
      chateau: state.chateau.trim() || state.name.trim(),
      category: state.category,
      aoc: state.aoc.trim(),
      price: Number(state.price),
      description: state.description.trim(),
      image: state.image.trim() || "/ldp/wines/placeholder.png",
      blend: state.blend.trim() || null,
      blendParts: state.blendParts.filter((p) => p.cepage.trim() || p.percent > 0),
      millesime: state.millesime.trim() || null,
      alcool: state.alcool.trim() || null,
      temperature: state.temperature.trim() || null,
      garde: state.garde.trim() || null,
      degOeil: state.degOeil.trim() || null,
      degNez: state.degNez.trim() || null,
      degBouche: state.degBouche.trim() || null,
      accords: state.accords
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      featured: state.featured,
    };

    setSaving(true);
    try {
      const isEdit = Boolean(wine);
      const url = isEdit
        ? `/api/admin/wines/${wine!.id}`
        : "/api/admin/wines";
      const method = isEdit ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: true; wine?: unknown }
        | { ok: false; error?: string }
        | null;

      if (data && data.ok) {
        toast.success(
          isEdit ? "Vin mis à jour." : "Vin créé avec succès."
        );
        onSuccess?.();
      } else {
        toast.error(data?.error ?? "Échec de l'enregistrement.");
      }
    } catch {
      toast.error("Erreur réseau. Réessayez.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 max-h-[70vh] overflow-y-auto pr-1"
    >
      {/* Champs principaux */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="wf-name">
            Nom <span className="text-destructive">*</span>
          </Label>
          <Input
            id="wf-name"
            value={state.name}
            onChange={(e) => set("name", e.target.value)}
            onBlur={handleNameBlur}
            placeholder="Château Les Hauts de Palette"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="wf-chateau">Château</Label>
          <Input
            id="wf-chateau"
            value={state.chateau}
            onChange={(e) => set("chateau", e.target.value)}
            placeholder="Identique au nom si vide"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="wf-cat">
            Couleur <span className="text-destructive">*</span>
          </Label>
          <Select
            value={state.category}
            onValueChange={(v) => set("category", v as WineCategory)}
          >
            <SelectTrigger id="wf-cat" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {WINE_CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="wf-aoc">
            Appellation <span className="text-destructive">*</span>
          </Label>
          <Input
            id="wf-aoc"
            value={state.aoc}
            onChange={(e) => set("aoc", e.target.value)}
            placeholder="AOC Graves"
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="wf-price">
            Prix (€) <span className="text-destructive">*</span>
          </Label>
          <Input
            id="wf-price"
            type="number"
            step="0.10"
            min="0"
            value={state.price}
            onChange={(e) => set("price", e.target.value)}
            placeholder="9,90"
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="wf-millesime">Millésime</Label>
          <Input
            id="wf-millesime"
            value={state.millesime}
            onChange={(e) => set("millesime", e.target.value)}
            placeholder="2020"
          />
        </div>
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <Label htmlFor="wf-desc">Description</Label>
        <Textarea
          id="wf-desc"
          value={state.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="Quelques mots sur ce vin, son terroir, sa personnalité…"
          rows={3}
        />
      </div>

      {/* Image */}
      <div className="space-y-1.5">
        <Label>Image de la bouteille</Label>
        <ImageUploader
          value={state.image}
          onChange={(p) => set("image", p)}
        />
      </div>

      {/* Assemblage */}
      <div className="space-y-2">
        <Label>Assemblage (cépages)</Label>
        <BlendComposer
          value={state.blendParts}
          onChange={handleBlendPartsChange}
        />
        <div className="space-y-1.5">
          <Label htmlFor="wf-blend" className="text-xs text-muted-foreground">
            Texte d&apos;assemblage (auto-généré, éditable)
          </Label>
          <Input
            id="wf-blend"
            value={state.blend}
            onChange={(e) => {
              blendTouchedRef.current = true;
              set("blend", e.target.value);
            }}
            placeholder="80% Merlot, 20% Cabernet Sauvignon"
          />
        </div>
      </div>

      {/* Mis en avant */}
      <div className="flex items-center justify-between rounded-lg border border-border bg-muted/40 p-3">
        <div>
          <Label
            htmlFor="wf-featured"
            className="cursor-pointer font-medium text-foreground"
          >
            Mis en avant sur l&apos;accueil
          </Label>
          <p className="text-xs text-muted-foreground">
            Ce vin sera affiché dans la sélection de la page d&apos;accueil.
          </p>
        </div>
        <Switch
          id="wf-featured"
          checked={state.featured}
          onCheckedChange={(v) => set("featured", v)}
        />
      </div>

      {/* Fiche détaillée */}
      <Collapsible open={detailOpen} onOpenChange={setDetailOpen}>
        <CollapsibleTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            className="w-full justify-between border border-dashed border-border"
          >
            <span className="font-medium text-foreground">
              Fiche détaillée (optionnel)
            </span>
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform",
                detailOpen && "rotate-180"
              )}
            />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 pt-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="wf-alcool">Degré alcoolique</Label>
              <Input
                id="wf-alcool"
                value={state.alcool}
                onChange={(e) => set("alcool", e.target.value)}
                placeholder="13 %"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="wf-temp">Température de service</Label>
              <Input
                id="wf-temp"
                value={state.temperature}
                onChange={(e) => set("temperature", e.target.value)}
                placeholder="16-18 °C"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="wf-garde">Potentiel de garde</Label>
              <Input
                id="wf-garde"
                value={state.garde}
                onChange={(e) => set("garde", e.target.value)}
                placeholder="5-8 ans"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="wf-oeil">Œil</Label>
              <Textarea
                id="wf-oeil"
                value={state.degOeil}
                onChange={(e) => set("degOeil", e.target.value)}
                rows={2}
                placeholder="Robe rubis profond…"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="wf-nez">Nez</Label>
              <Textarea
                id="wf-nez"
                value={state.degNez}
                onChange={(e) => set("degNez", e.target.value)}
                rows={2}
                placeholder="Fruits noirs, épices…"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="wf-bouche">Bouche</Label>
              <Textarea
                id="wf-bouche"
                value={state.degBouche}
                onChange={(e) => set("degBouche", e.target.value)}
                rows={2}
                placeholder="Tanins soyeux, finale longue…"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="wf-accords">Accords mets-vins</Label>
            <Input
              id="wf-accords"
              value={state.accords}
              onChange={(e) => set("accords", e.target.value)}
              placeholder="Agneau, canard, fromages affinés (séparés par des virgules)"
            />
            <p className="text-xs text-muted-foreground">
              Séparez chaque accord par une virgule.
            </p>
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={saving}
        >
          Annuler
        </Button>
        <Button
          type="submit"
          disabled={saving}
          className="bg-[oklch(0.68_0.16_45)] text-[oklch(0.99_0.005_75)] hover:bg-[oklch(0.62_0.16_45)]"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {wine ? "Enregistrer" : "Créer le vin"}
        </Button>
      </div>
    </form>
  );
}
