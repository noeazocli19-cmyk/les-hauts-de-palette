"use client";

import { Reveal } from "../reveal";
import type { ReactNode } from "react";

/**
 * En-tête cinématographique des pages internes.
 * Dégage la navbar fixe et pose l'ambiance de la page.
 */
export function PageHeader({
  eyebrow,
  title,
  highlight,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative pt-32 sm:pt-40 pb-16 sm:pb-24 px-5 sm:px-8 overflow-hidden">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-[var(--terra)]" />
            <p className="eyebrow text-[var(--terra)]">{eyebrow}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="display text-[14vw] sm:text-[10vw] lg:text-[7vw] leading-[0.92] text-foreground">
            {title}
            {highlight && (
              <>
                <br />
                <span className="text-foreground/40">{highlight}</span>
              </>
            )}
          </h1>
        </Reveal>
        {description && (
          <Reveal delay={0.25}>
            <p className="mt-8 text-lg sm:text-xl text-foreground/65 leading-relaxed max-w-2xl">
              {description}
            </p>
          </Reveal>
        )}
        {children && (
          <Reveal delay={0.35}>
            <div className="mt-8">{children}</div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
