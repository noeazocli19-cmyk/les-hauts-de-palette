"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "./page-router";
import { useAnonSession } from "@/hooks/use-anon-session";
import { HomePage } from "./pages/home-page";
import { MaisonPage } from "./pages/maison-page";
import { VinsPage } from "./pages/vins-page";
import { ChateauxPage } from "./pages/chateaux-page";
import { ContactPage } from "./pages/contact-page";
import { AccordsPage } from "./pages/accords-page";
import { CellierPage } from "./pages/cellier-page";
import { FaqPage } from "./pages/faq-page";
import { ProsPage } from "./pages/pros-page";
import { BlogPage } from "./pages/blog-page";
import { LegalPage } from "./pages/legal-page";
import { CgvPage } from "./pages/cgv-page";

/**
 * Rend la page courante avec une transition cinématique.
 * La 3D de fond reste continue (hors AnimatePresence) pour un
 * passage fluide entre pages.
 */
export function PageView() {
  const { page } = useRouter();
  const session = useAnonSession();
  const lastLogged = useRef<string | null>(null);

  // Comptabilise chaque visite de page (analytics côté admin).
  useEffect(() => {
    if (lastLogged.current === page) return;
    lastLogged.current = page;
    void fetch("/api/visits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ page, session }),
      keepalive: true,
    }).catch(() => {
      /* base injoignable — silencieux */
    });
  }, [page, session]);

  const render = () => {
    switch (page) {
      case "accueil":
        return <HomePage />;
      case "maison":
        return <MaisonPage />;
      case "vins":
        return <VinsPage />;
      case "chateaux":
        return <ChateauxPage />;
      case "accords":
        return <AccordsPage />;
      case "cellier":
        return <CellierPage />;
      case "faq":
        return <FaqPage />;
      case "pros":
        return <ProsPage />;
      case "blog":
        return <BlogPage />;
      case "legal":
        return <LegalPage />;
      case "cgv":
        return <CgvPage />;
      case "contact":
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={page}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
      >
        {render()}
      </motion.main>
    </AnimatePresence>
  );
}
