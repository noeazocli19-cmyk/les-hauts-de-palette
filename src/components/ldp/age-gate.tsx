"use client";

import { useEffect, useState } from "react";

const KEY = "ldp-age-ok";

/**
 * Portail 18+ cinématique — affiché au premier passage,
 * mémorisé en localStorage. Conformité légale (vente d'alcool).
 */
export function AgeGate() {
  const [show, setShow] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = !!localStorage.getItem(KEY);
    } catch {
      /* ignore */
    }
    if (dismissed) return;
    // petit délai pour laisser le loader se fermer
    const t = setTimeout(() => setShow(true), 1400);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setClosing(true);
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
    setTimeout(() => setShow(false), 600);
  };

  const refuse = () => {
    window.location.href = "https://www.google.com";
  };

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center transition-opacity duration-600 ${
        closing ? "opacity-0" : "opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(ellipse at center, oklch(0.12 0.02 40), oklch(0.06 0.015 40))",
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Vérification de l'âge"
    >
      {/* Halo terracotta */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(235,103,50,0.25), transparent 55%)",
        }}
      />

      <div
        className="relative max-w-lg mx-auto px-8 text-center"
        style={{
          opacity: closing ? 0 : 1,
          transform: closing ? "translateY(20px)" : "translateY(0)",
          transition: "all 0.6s ease",
        }}
      >
        <img
          src="/ldp/logo-blanc.svg"
          alt="Les Hauts de Palette"
          className="h-16 w-auto mx-auto mb-8"
          style={{
            animation: "ldpFadeUp 0.8s ease both",
          }}
        />

        <p
          className="eyebrow text-[var(--terra)] mb-4"
          style={{ animation: "ldpFadeUp 0.8s ease 0.15s both" }}
        >
          Vente de vins — Avertissement
        </p>

        <h2
          className="display text-4xl sm:text-5xl text-cream mb-6 leading-tight"
          style={{ animation: "ldpFadeUp 0.8s ease 0.25s both" }}
        >
          Avez-vous plus
          <br />
          de 18 ans ?
        </h2>

        <p
          className="text-cream/60 leading-relaxed mb-10 max-w-sm mx-auto"
          style={{ animation: "ldpFadeUp 0.8s ease 0.35s both" }}
        >
          Ce site est destiné à un public majeur car il a pour but de vendre de
          l'alcool. L'abus d'alcool est dangereux pour la santé, les boissons
          alcoolisées sont à consommer avec modération.
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
          style={{ animation: "ldpFadeUp 0.8s ease 0.45s both" }}
        >
          <button
            onClick={close}
            className="btn-terra px-10 py-4 text-sm tracking-[0.2em] uppercase w-full sm:w-auto"
          >
            Oui, j'ai 18 ans
          </button>
          <button
            onClick={refuse}
            className="px-10 py-4 text-sm tracking-[0.2em] uppercase border border-cream/30 text-cream/70 hover:text-cream hover:border-cream/60 transition-colors w-full sm:w-auto"
          >
            Non
          </button>
        </div>

        <p
          className="mt-10 text-[0.7rem] tracking-[0.15em] uppercase text-cream/30"
          style={{ animation: "ldpFadeUp 0.8s ease 0.55s both" }}
        >
          Les Hauts de Palette • Depuis 1859
        </p>
      </div>

      <style>{`
        @keyframes ldpFadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
