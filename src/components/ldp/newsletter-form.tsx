"use client";

import { useState } from "react";
import { Mail, Check, Loader2 } from "lucide-react";

/**
 * Formulaire d'inscription newsletter — POST /api/newsletter (Prisma).
 */
export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || status === "loading") return;
    setStatus("loading");
    setMsg("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStatus("ok");
        setMsg(data.message || "Inscription confirmée. Merci !");
        setEmail("");
      } else {
        setStatus("error");
        setMsg(data.error || "Une erreur est survenue.");
      }
    } catch {
      setStatus("error");
      setMsg("Erreur réseau, réessayez.");
    }
  };

  if (compact) {
    return (
      <form onSubmit={submit} className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Votre e-mail"
          required
          disabled={status === "loading"}
          className="flex-1 bg-background/60 border border-border/60 px-4 py-2.5 text-sm text-foreground placeholder:text-foreground/40 focus:border-[var(--terra)] outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn-terra px-5 py-2.5 text-xs tracking-[0.15em] uppercase disabled:opacity-50"
        >
          {status === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : status === "ok" ? (
            <Check className="h-4 w-4" />
          ) : (
            "OK"
          )}
        </button>
        {msg && (
          <span
            className={`text-xs self-center ${
              status === "ok" ? "text-[var(--terra)]" : "text-red-400"
            }`}
          >
            {msg}
          </span>
        )}
      </form>
    );
  }

  return (
    <div className="max-w-md">
      <form onSubmit={submit} className="space-y-3">
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Votre adresse e-mail"
            required
            disabled={status === "loading"}
            className="w-full bg-background/60 border border-border/60 pl-11 pr-4 py-3.5 text-sm text-foreground placeholder:text-foreground/40 focus:border-[var(--terra)] outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn-terra w-full inline-flex items-center justify-center gap-2 py-3.5 text-sm tracking-[0.18em] uppercase disabled:opacity-50"
        >
          {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
          {status === "ok" && <Check className="h-4 w-4" />}
          {status === "loading"
            ? "Inscription…"
            : status === "ok"
            ? "Inscrit !"
            : "Je m'inscris"}
        </button>
      </form>
      {msg && (
        <p
          className={`mt-3 text-sm ${
            status === "ok" ? "text-[var(--terra)]" : "text-red-400"
          }`}
        >
          {msg}
        </p>
      )}
      <p className="mt-3 text-[0.7rem] text-foreground/40 leading-relaxed">
        En vous inscrivant, vous acceptez de recevoir nos actualités. Vos données
        ne seront jamais cédées. Désinscription en un clic.
      </p>
    </div>
  );
}
