"use client";

import { useEffect, useState } from "react";
import { SmoothScroll } from "@/components/ldp/smooth-scroll";
import { Loader } from "@/components/ldp/loader";
import { CustomCursor } from "@/components/ldp/custom-cursor";
import { Navbar } from "@/components/ldp/navbar";
import { Footer } from "@/components/ldp/footer";
import { FloatingContact } from "@/components/ldp/floating-contact";
import { PageRouterProvider } from "@/components/ldp/page-router";
import { PageView } from "@/components/ldp/page-view";
import { SceneBackground } from "@/components/three/scene-background";
import { AgeGate } from "@/components/ldp/age-gate";
import { TopBanner } from "@/components/ldp/top-banner";
import { WineModal } from "@/components/ldp/wine-modal";
import { Suspense } from "react";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (loaded) {
      window.scrollTo(0, 0);
    }
  }, [loaded]);

  return (
    <>
      <Loader onComplete={() => setLoaded(true)} />
      <CustomCursor />

      {/* Toile de fond 3D globale — fixe, derrière tout le contenu */}
      <Suspense fallback={null}>
        <SceneBackground />
      </Suspense>

      <SmoothScroll>
        <PageRouterProvider>
          <div className="relative z-10 min-h-screen flex flex-col">
            <TopBanner />
            <Navbar />
            <PageView />
            <Footer />
            <FloatingContact />
            {/* Fiche détaillée d'un vin (modal global) */}
            <WineModal />
          </div>
        </PageRouterProvider>
      </SmoothScroll>

      {/* Portail 18+ (âge gate) — au-dessus de tout, après le loader */}
      <AgeGate />
    </>
  );
}
