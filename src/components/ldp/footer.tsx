"use client";

import { company, nav } from "@/data/company";
import { Facebook, Instagram, Linkedin, Phone, MapPin, Heart, GitCompare, FileText, HelpCircle, Briefcase } from "lucide-react";
import { useRouter, type PageId } from "./page-router";
import { NewsletterForm } from "./newsletter-form";
import { useCellar } from "@/hooks/use-cellar";

export function Footer() {
  const { navigate } = useRouter();
  const { count } = useCellar();

  const moreLinks: { label: string; page: PageId; Icon: typeof FileText }[] = [
    { label: "Accords mets-vins", page: "accords", Icon: Heart },
    { label: `Mon cellier${count ? ` (${count})` : ""}`, page: "cellier", Icon: GitCompare },
    { label: "Professionnels", page: "pros", Icon: Briefcase },
    { label: "Aide & F.A.Q.", page: "faq", Icon: HelpCircle },
    { label: "Mentions légales", page: "legal", Icon: FileText },
    { label: "CGV", page: "cgv", Icon: FileText },
  ];
  return (
    <footer className="relative bg-[oklch(0.10_0.012_40)] text-cream pt-16 pb-8 px-5 sm:px-8 mt-auto">
      <div className="mx-auto max-w-7xl">
        {/* Top */}
        <div className="grid lg:grid-cols-12 gap-10 pb-12 border-b border-cream/10">
          {/* Logo + desc */}
          <div className="lg:col-span-5">
            <img
              src="/ldp/logo-blanc.svg"
              alt="Les Hauts de Palette"
              className="h-12 w-auto mb-5"
            />
            <p className="text-cream/50 text-sm leading-relaxed max-w-sm mb-6">
              {company.shortDescription}
            </p>
            <div className="flex items-center gap-3">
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
                  className="w-9 h-9 flex items-center justify-center border border-cream/20 hover:border-[var(--terra)] hover:bg-[var(--terra)] transition-colors"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <p className="eyebrow text-cream/40 mb-5">Navigation</p>
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => navigate(item.page as PageId)}
                    className="link-underline text-sm text-cream/70 hover:text-cream transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Liens utiles */}
          <div className="lg:col-span-3">
            <p className="eyebrow text-cream/40 mb-5">Liens utiles</p>
            <ul className="space-y-3">
              {moreLinks.map(({ label, page, Icon }) => (
                <li key={page}>
                  <button
                    onClick={() => navigate(page)}
                    className="link-underline text-sm text-cream/70 hover:text-cream transition-colors text-left inline-flex items-center gap-2"
                  >
                    <Icon className="h-3.5 w-3.5 text-[var(--terra)]/70" />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div className="lg:col-span-4">
            <p className="eyebrow text-cream/40 mb-5">Newsletter</p>
            <p className="text-xs text-cream/50 mb-4 leading-relaxed">
              Recevez nos actualités, conseils de dégustation et offres
              privées. Un e-mail par mois, pas plus.
            </p>
            <NewsletterForm compact />
            <div className="mt-6">
              <p className="eyebrow text-cream/40 mb-3">Maison</p>
              <ul className="space-y-3 text-sm text-cream/70">
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-0.5 text-[var(--terra)] shrink-0" />
                  <span>
                    {company.address.street}
                    <br />
                    {company.address.postalCode} {company.address.city}, France
                  </span>
                </li>
                <li>
                  <a
                    href={`tel:${company.phoneHref}`}
                    className="flex items-center gap-3 hover:text-[var(--terra)] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[var(--terra)] shrink-0" />
                    <span className="tabular-nums">{company.phone}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Avantages */}
        <div className="grid sm:grid-cols-3 gap-6 py-8 border-b border-cream/10">
          {company.benefits.map((b) => (
            <div key={b.title}>
              <p className="text-sm text-cream font-medium mb-1">{b.title}</p>
              <p className="text-xs text-cream/40">{b.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/40">
          <p>
            © {new Date().getFullYear()} Les Hauts de Palette. Tous droits réservés.
          </p>
          <p className="text-cream/30">
            L'abus d'alcool est dangereux pour la santé. À consommer avec modération.
          </p>
        </div>
      </div>
    </footer>
  );
}
