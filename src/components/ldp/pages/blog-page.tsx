"use client";

import { useState } from "react";
import { PageHeader } from "./page-header";
import { Reveal } from "../reveal";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  ArrowRight,
  Clock,
  Grape,
  Sparkles,
  Leaf,
  Mail,
} from "lucide-react";

const COMING_SOON_ARTICLES = [
  {
    icon: Grape,
    category: "Conseils",
    title: "Comment choisir son vin de Bordeaux",
    excerpt:
      "Appellations, cépages, millésimes : un guide simple pour sélectionner le vin adapté à chaque occasion.",
    read: "5 min de lecture",
  },
  {
    icon: Sparkles,
    category: "Accords mets-vins",
    title: "Les accords mets-vins essentiels",
    excerpt:
      "Rouges, blancs, rosés, moelleux : quel vin servir avec quel plat pour sublimer vos repas.",
    read: "7 min de lecture",
  },
  {
    icon: Leaf,
    category: "Domaine",
    title: "Notre démarche environnementale",
    excerpt:
      "De la certification HVE à la culture raisonnée : comment la famille YUNG préserve le terroir bordelais.",
    read: "6 min de lecture",
  },
];

/**
 * Page Actualités & Conseils — coming soon, premium.
 */
export function BlogPage() {
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  // Les visites sont comptabilisées globalement par <PageView /> (analytics admin).

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Veuillez saisir une adresse e-mail valide.");
      return;
    }
    setSubscribing(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Échec de l'inscription.");
      }
      toast.success(json.message || "Merci ! Vous êtes inscrit à notre newsletter.");
      setEmail("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur, réessayez.");
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Actualités"
        title="Actualités"
        highlight="& Conseils"
        description="Articles, conseils de dégustation et actualités du domaine. Notre famille partage ici son savoir-faire, ses coulisses et ses sélections de saison."
      />

      {/* Articles à venir */}
      <section className="px-5 sm:px-8 pb-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mb-10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[var(--terra)]" />
                <h2 className="eyebrow text-[var(--terra)]">À venir</h2>
              </div>
              <Badge
                variant="outline"
                className="border-foreground/20 text-foreground/50"
              >
                <Clock className="size-3" />
                Bientôt disponible
              </Badge>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COMING_SOON_ARTICLES.map((article, i) => (
              <Reveal key={article.title} delay={i * 0.1}>
                <article className="glass-panel group relative h-full overflow-hidden rounded-2xl">
                  {/* Visual placeholder */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-foreground/5 to-foreground/15">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <article.icon className="size-16 text-[var(--terra)]/40 transition-transform duration-700 group-hover:scale-110" />
                    </div>
                    <Badge
                      variant="outline"
                      className="absolute top-4 left-4 border-[var(--terra)]/40 bg-background/40 text-[var(--terra)]"
                    >
                      À venir
                    </Badge>
                  </div>

                  <div className="p-6">
                    <p className="eyebrow text-[var(--terra)] mb-3">
                      {article.category}
                    </p>
                    <h3 className="font-heading text-xl text-cream mb-3 leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-sm text-foreground/60 leading-relaxed mb-4">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-foreground/40">
                      <span>{article.read}</span>
                      <span className="inline-flex items-center gap-1 text-foreground/40">
                        Bientôt
                        <ArrowRight className="size-3" />
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-5 sm:px-8 pb-24">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="glass-panel-strong rounded-2xl p-8 sm:p-12 text-center">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--terra)]/15">
                <Mail className="size-5 text-[var(--terra)]" />
              </div>
              <p className="eyebrow text-[var(--terra)] mb-4">Newsletter</p>
              <h3 className="display text-2xl sm:text-3xl text-cream mb-4 leading-tight">
                Recevez les actualités du domaine
              </h3>
              <p className="text-foreground/65 max-w-lg mx-auto mb-8 leading-relaxed">
                Sorties de cuvées, conseils de dégustation, événements et
                actualités du domaine : soyez les premiers informés.
              </p>

              <form
                onSubmit={handleSubscribe}
                className="mx-auto flex w-full max-w-md flex-col sm:flex-row gap-3"
              >
                <Input
                  type="email"
                  placeholder="Votre adresse e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 flex-1 bg-background/40 border-foreground/15 text-cream placeholder:text-foreground/40"
                />
                <button
                  type="submit"
                  disabled={subscribing}
                  className="btn-terra inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium whitespace-nowrap disabled:opacity-70"
                >
                  {subscribing ? "Inscription…" : "S'inscrire"}
                  {!subscribing && <ArrowRight className="size-4" />}
                </button>
              </form>
              <p className="mt-4 text-xs text-foreground/40">
                En vous inscrivant, vous acceptez de recevoir nos e-mails.
                Désinscription en un clic.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
