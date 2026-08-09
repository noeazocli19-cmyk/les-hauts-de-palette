"use client";

import { useState } from "react";
import { company } from "@/data/company";
import { Reveal } from "./reveal";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin, Send } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    project: "",
    message: "",
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Échec de l'envoi.");
      }
      setSent(true);
      setForm({ name: "", phone: "", email: "", project: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur, réessayez.");
    } finally {
      setSending(false);
    }
  };

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <section id="contact" className="relative py-24 sm:py-32 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Infos */}
          <div>
            <Reveal>
              <p className="eyebrow text-[var(--terra)] mb-4">Contact</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-5xl sm:text-7xl leading-[1.02] mb-8">
                Entrons en
                <br />
                <span className="text-foreground/40">conversation.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-foreground/65 leading-relaxed mb-10 max-w-md">
                Une question sur un vin, une commande, un projet professionnel ?
                Notre équipe vous répond du lundi au vendredi.
              </p>
            </Reveal>

            <div className="space-y-6">
              <Reveal delay={0.3}>
                <a
                  href={`tel:${company.phoneHref}`}
                  className="group flex items-start gap-4"
                  data-cursor="hover"
                >
                  <span className="shrink-0 w-11 h-11 flex items-center justify-center border border-border group-hover:border-[var(--terra)] group-hover:bg-[var(--terra)] transition-colors">
                    <Phone className="h-4 w-4 group-hover:text-white transition-colors" />
                  </span>
                  <div>
                    <p className="eyebrow text-foreground/40 mb-1">Téléphone</p>
                    <p className="text-lg group-hover:text-[var(--terra)] transition-colors tabular-nums">
                      {company.phone}
                    </p>
                  </div>
                </a>
              </Reveal>

              <Reveal delay={0.4}>
                <div className="flex items-start gap-4">
                  <span className="shrink-0 w-11 h-11 flex items-center justify-center border border-border">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="eyebrow text-foreground/40 mb-1">Adresse</p>
                    <p className="text-lg leading-snug">
                      {company.address.street}
                      <br />
                      {company.address.postalCode} {company.address.city}
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.5}>
                <div className="flex items-start gap-4">
                  <span className="shrink-0 w-11 h-11 flex items-center justify-center border border-border">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="eyebrow text-foreground/40 mb-1">Horaires</p>
                    <p className="text-base text-foreground/70 leading-snug">
                      {company.hours}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Réseaux */}
            <Reveal delay={0.6}>
              <div className="mt-10 flex items-center gap-3">
                <span className="eyebrow text-foreground/40 mr-2">Suivez-nous</span>
                {[
                  { Icon: Facebook, href: company.social.facebook, label: "Facebook" },
                  { Icon: Instagram, href: company.social.instagram, label: "Instagram" },
                  { Icon: Linkedin, href: company.social.linkedin, label: "LinkedIn" },
                ].map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 flex items-center justify-center border border-border hover:bg-foreground hover:text-background transition-colors"
                    data-cursor="hover"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Formulaire */}
          <Reveal delay={0.3}>
            <form
              onSubmit={onSubmit}
              className="bg-card p-8 sm:p-10 border border-border/60 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Nom complet" required>
                  <input
                    required
                    value={form.name}
                    onChange={update("name")}
                    className="w-full bg-transparent border-b border-border py-2.5 focus:border-[var(--terra)] outline-none transition-colors text-base"
                    placeholder="Votre nom"
                  />
                </Field>
                <Field label="Téléphone">
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={update("phone")}
                    className="w-full bg-transparent border-b border-border py-2.5 focus:border-[var(--terra)] outline-none transition-colors text-base"
                    placeholder="06 00 00 00 00"
                  />
                </Field>
              </div>
              <Field label="Email" required>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={update("email")}
                  className="w-full bg-transparent border-b border-border py-2.5 focus:border-[var(--terra)] outline-none transition-colors text-base"
                  placeholder="vous@exemple.fr"
                />
              </Field>
              <Field label="Votre projet">
                <input
                  value={form.project}
                  onChange={update("project")}
                  className="w-full bg-transparent border-b border-border py-2.5 focus:border-[var(--terra)] outline-none transition-colors text-base"
                  placeholder="Particulier / Professionnel / Cadeau..."
                />
              </Field>
              <Field label="Message" required>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={update("message")}
                  className="w-full bg-transparent border-b border-border py-2.5 focus:border-[var(--terra)] outline-none transition-colors text-base resize-none"
                  placeholder="Dites-nous tout..."
                />
              </Field>

              <button
                type="submit"
                disabled={sent || sending}
                className="btn-terra group w-full inline-flex items-center justify-center gap-3 py-4 text-sm tracking-[0.2em] uppercase disabled:opacity-70"
              >
                {sending
                  ? "Envoi en cours…"
                  : sent
                  ? "Message envoyé — merci !"
                  : "Envoyer le message"}
                {!sent && !sending && (
                  <Send className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                )}
              </button>
              {error && (
                <p className="text-xs text-red-400 text-center">{error}</p>
              )}
              <p className="text-[0.7rem] text-foreground/40 text-center leading-relaxed">
                L'abus d'alcool est dangereux pour la santé. À consommer avec modération.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="eyebrow text-foreground/50 mb-1 block">
        {label} {required && <span className="text-[var(--terra)]">*</span>}
      </span>
      {children}
    </label>
  );
}
