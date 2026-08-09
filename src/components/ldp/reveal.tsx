"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  as?: keyof JSX.IntrinsicElements;
}

/**
 * Reveal au scroll via IntersectionObserver.
 * Léger, SSR-safe, respecte prefers-reduced-motion.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 28,
  once = true,
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  // État initial : visible si reduced-motion (évite setState synchrone dans l'effet)
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Si déjà visible (reduced-motion), rien à faire
    if (visible) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setVisible(true), delay);
            if (once) obs.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay, once, visible]);

  const Component = Tag as any;
  return (
    <Component
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : `translateY(${y}px)`,
        transition: "opacity 1s cubic-bezier(0.22,1,0.36,1), transform 1s cubic-bezier(0.22,1,0.36,1)",
        willChange: "opacity, transform",
      }}
    >
      {children}
    </Component>
  );
}
