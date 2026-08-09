"use client";

import { useEffect, useState } from "react";

export type DeviceTier = "high" | "medium" | "low" | "fallback";

/**
 * Évalue la puissance de l'appareil pour adapter l'expérience 3D.
 * high   : desktop puissant (WebGL2, ≥ 4 cores, desktop)
 * medium : desktop moyen ou mobile puissant
 * low    : mobile moyen
 * fallback : WebGL indisponible
 */
export function useDevicePerformance(): DeviceTier {
  const [tier, setTier] = useState<DeviceTier>("high");

  useEffect(() => {
    const checks = () => {
      // WebGL support
      let gl: WebGL2RenderingContext | WebGLRenderingContext | null = null;
      try {
        const canvas = document.createElement("canvas");
        gl =
          (canvas.getContext("webgl2") as WebGL2RenderingContext) ||
          (canvas.getContext("webgl") as WebGLRenderingContext);
      } catch {
        gl = null;
      }
      if (!gl) {
        setTier("fallback");
        return;
      }

      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      const cores = navigator.hardwareConcurrency || 4;
      const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory || 4;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reducedMotion) {
        setTier("low");
        return;
      }

      if (isMobile) {
        if (cores >= 6 && mem >= 4) setTier("medium");
        else setTier("low");
      } else {
        if (cores >= 8 && mem >= 8) setTier("high");
        else setTier("medium");
      }
    };
    checks();
  }, []);

  return tier;
}
