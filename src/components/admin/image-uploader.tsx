"use client";

import * as React from "react";
import { Upload, Loader2, Link2, X, ImageIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  value: string;
  onChange: (path: string) => void;
  /** Désactive l'upload (p.ex. base de données non configurée). */
  disabled?: boolean;
}

/**
 * Téléversement d'image de bouteille avec aperçu, fallback par URL.
 * - Bouton « Choisir un fichier » → POST /api/admin/upload (multipart).
 * - Champ URL : pour coller une image déjà hébergée (/ldp/wines/…).
 */
export function ImageUploader({ value, onChange, disabled }: ImageUploaderProps) {
  const fileRef = React.useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleFile = async (file: File) => {
    setError(null);
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: true; path: string }
        | { ok: false; error?: string }
        | null;
      if (data && data.ok) {
        onChange(data.path);
      } else {
        setError(data?.error ?? "Échec du téléversement.");
      }
    } catch {
      setError("Erreur réseau lors du téléversement.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        {/* Aperçu */}
        <div className="relative flex h-32 w-24 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-muted/60">
          {value ? (
            <>
              <img
                src={value}
                alt="Aperçu bouteille"
                className="h-full w-full object-contain"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
              <button
                type="button"
                onClick={() => onChange("")}
                className="absolute top-1 right-1 rounded-full bg-background/90 p-0.5 text-muted-foreground shadow-sm hover:text-destructive"
                aria-label="Retirer l'image"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <ImageIcon className="h-8 w-8 text-muted-foreground/40" />
          )}
        </div>

        <div className="flex-1 space-y-2">
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void handleFile(f);
              e.target.value = "";
            }}
            disabled={disabled || uploading}
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => fileRef.current?.click()}
            disabled={disabled || uploading}
            className="w-full justify-start"
          >
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
            {uploading ? "Téléversement…" : "Choisir un fichier"}
          </Button>

          <div className="relative">
            <Label htmlFor="img-url" className="sr-only">
              Ou collez une URL d&apos;image
            </Label>
            <Link2 className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="img-url"
              placeholder="ou collez une URL (/ldp/wines/…)"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className={cn("pl-8", disabled && "opacity-60")}
              disabled={disabled}
            />
          </div>

          <p className="text-xs text-muted-foreground">
            JPG, PNG, WebP, AVIF ou GIF — 8 Mo max. Le fichier est stocké dans
            <code className="mx-1 rounded bg-muted px-1 py-0.5 text-[10px]">
              /uploads/wines/
            </code>
          </p>
        </div>
      </div>

      {error && (
        <p className="text-xs font-medium text-destructive">{error}</p>
      )}
    </div>
  );
}
