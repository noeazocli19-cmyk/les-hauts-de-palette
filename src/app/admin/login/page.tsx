"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Grape, Loader2, LockKeyhole, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [checking, setChecking] = React.useState(true);

  // Si déjà authentifié → rediriger vers le dashboard.
  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/admin/login", { cache: "no-store" });
        const data = (await res.json().catch(() => null)) as
          | { ok: boolean; authed?: boolean }
          | null;
        if (!cancelled && data?.authed) {
          router.replace("/admin/dashboard");
        } else {
          setChecking(false);
        }
      } catch {
        setChecking(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || !password) return;
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: boolean; error?: string }
        | null;
      if (data?.ok) {
        toast.success("Connexion réussie.");
        router.push("/admin/dashboard");
        router.refresh();
      } else {
        toast.error(data?.error ?? "Mot de passe incorrect.");
      }
    } catch {
      toast.error("Erreur réseau. Réessayez.");
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[oklch(0.985_0.004_80)]">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-[oklch(0.985_0.004_80)] via-[oklch(0.97_0.008_70)] to-[oklch(0.95_0.02_70)] p-4">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, oklch(0.68 0.16 45) 0, transparent 35%), radial-gradient(circle at 80% 70%, oklch(0.55 0.12 25) 0, transparent 35%)",
        }}
        aria-hidden
      />
      <div className="relative w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour au site
        </Link>

        <Card className="border-border/80 shadow-lg">
          <CardHeader className="space-y-3 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[oklch(0.68_0.16_45)] text-[oklch(0.99_0.005_75)] shadow-md">
              <Grape className="h-7 w-7" />
            </div>
            <div className="space-y-1">
              <CardTitle className="text-2xl font-semibold">
                Espace Administration
              </CardTitle>
              <CardDescription>
                Les Hauts de Palette — back-office
              </CardDescription>
            </div>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="password">Mot de passe</Label>
                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="pl-9"
                    required
                    autoFocus
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-3">
              <Button
                type="submit"
                className="w-full bg-[oklch(0.68_0.16_45)] text-[oklch(0.99_0.005_75)] hover:bg-[oklch(0.62_0.16_45)]"
                disabled={loading || !password}
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <LockKeyhole className="h-4 w-4" />
                )}
                Se connecter
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Accès réservé à l&apos;équipe des Hauts de Palette.
              </p>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
