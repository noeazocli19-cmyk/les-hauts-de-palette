"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type PageId =
  | "accueil"
  | "maison"
  | "vins"
  | "chateaux"
  | "accords"
  | "cellier"
  | "faq"
  | "pros"
  | "blog"
  | "legal"
  | "cgv"
  | "contact";

export const PAGES: { id: PageId; label: string }[] = [
  { id: "accueil", label: "Accueil" },
  { id: "maison", label: "La Maison" },
  { id: "vins", label: "Vins" },
  { id: "chateaux", label: "Châteaux" },
  { id: "contact", label: "Contact" },
];

const VALID: PageId[] = [
  "accueil",
  "maison",
  "vins",
  "chateaux",
  "accords",
  "cellier",
  "faq",
  "pros",
  "blog",
  "legal",
  "cgv",
  "contact",
];

function pageFromHash(): PageId {
  if (typeof window === "undefined") return "accueil";
  const h = window.location.hash.replace("#", "").split("?")[0];
  return (VALID as string[]).includes(h) ? (h as PageId) : "accueil";
}

/* ---- useSyncExternalStore : sync URL hash -> React state (SSR-safe) ---- */
function subscribeHash(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}
function getHashPage(): PageId {
  return pageFromHash();
}
function getServerPage(): PageId {
  return "accueil";
}

interface RouterCtx {
  page: PageId;
  navigate: (page: PageId) => void;
}

const Ctx = createContext<RouterCtx>({
  page: "accueil",
  navigate: () => {},
});

export function PageRouterProvider({ children }: { children: ReactNode }) {
  const page = useSyncExternalStore(subscribeHash, getHashPage, getServerPage);

  const navigate = useCallback((next: PageId) => {
    if (typeof window === "undefined") return;
    const current = pageFromHash();
    if (current === next) {
      // Même page : remonte en haut
      const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
      if (lenis) lenis.scrollTo(0, { immediate: false });
      else window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    // Change le hash → hashchange → useSyncExternalStore met à jour `page`
    window.location.hash = next;
  }, []);

  // Reset scroll en haut à chaque changement de hash (navigation).
  // Appelé dans un callback d'événement — pas de setState synchrone.
  useEffect(() => {
    const onHash = () => {
      const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: "auto" });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const value = useMemo(() => ({ page, navigate }), [page, navigate]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

interface LenisLike {
  scrollTo: (target: number, opts?: { immediate?: boolean }) => void;
}

export function useRouter() {
  return useContext(Ctx);
}

/**
 * Hook utilitaire : retourne un onClick qui navigue vers une page.
 */
export function useNavigateClick(page: PageId) {
  const { navigate } = useRouter();
  return (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(page);
  };
}
