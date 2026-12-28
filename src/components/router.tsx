"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import { getSeo } from "@/lib/seo";
import { APP_REGISTER_URL } from "@/lib/links";

export type View = "home" | "register" | "download" | "blog" | "post" | "not-found";
export type RoutePath = "/" | "/register" | "/download" | `/blog/${string}`;

export interface WinlyRouter {
  view: View;
  /** Normalised path of the current page, with a trailing slash */
  path: string;
  /** Navigate to a page without a full reload */
  navigate: (to: RoutePath) => void;
  /** Scroll to a landing-page section, switching to Home first if needed */
  goToSection: (id: string) => void;
}

const RouterContext = createContext<WinlyRouter | null>(null);

/** Helper to extract and store referral code from URL search parameters or hash */
export function captureAndGetReferralCode(): string {
  if (typeof window === "undefined") return "";

  try {
    // 1. Check window.location.search
    const searchParams = new URLSearchParams(window.location.search);
    let code =
      searchParams.get("p") ||
      searchParams.get("referralCode") ||
      searchParams.get("ref") ||
      searchParams.get("code");

    // 2. Check window.location.hash for query parameters e.g. #games?p=DIST-4CHL8P
    if (!code && window.location.hash.includes("?")) {
      const hashQuery = window.location.hash.split("?")[1];
      if (hashQuery) {
        const hashParams = new URLSearchParams(hashQuery);
        code =
          hashParams.get("p") ||
          hashParams.get("referralCode") ||
          hashParams.get("ref") ||
          hashParams.get("code");
      }
    }

    // 3. If code found in URL, save to storage
    if (code) {
      const cleanCode = code.trim();
      sessionStorage.setItem("winly777_ref_code", cleanCode);
      localStorage.setItem("winly777_ref_code", cleanCode);
      return cleanCode;
    }

    // 4. Fallback to stored code
    return (
      sessionStorage.getItem("winly777_ref_code") ||
      localStorage.getItem("winly777_ref_code") ||
      ""
    );
  } catch {
    return "";
  }
}

const PATHS = { home: "/", register: "/register/", download: "/download/" } as const;

function parseBlogPath(pathname: string): { view: View; path: string } | null {
  const parts = pathname.toLowerCase().split("/").filter(Boolean);
  if (parts[0] !== "blog") return null;
  if (parts.length === 1) return { view: "blog", path: "/blog/" };
  if (parts.length === 2) return { view: "post", path: `/blog/${parts[1]}/` };
  return null;
}

interface Route {
  view: View;
  path: string;
  section?: string;
}

function parseLocation(initialPath = "/"): Route {
  // Prerender: no window, so the page being built is passed in
  if (typeof window === "undefined") {
    const clean = initialPath.split("?")[0].split("#")[0].toLowerCase();
    const blog = parseBlogPath(clean);
    if (blog) return blog;
    if (clean === "/download" || clean === "/download/") {
      return { view: "download", path: PATHS.download };
    }
    if (clean === "/" || clean === "" || clean === "/index.html") {
      return { view: "home", path: PATHS.home };
    }
    return { view: "not-found", path: clean };
  }

  captureAndGetReferralCode();

  const path = window.location.pathname.toLowerCase();
  const rawHash = window.location.hash.replace(/^#\/?/, "").trim();
  // Strip any query string attached to hash e.g. "games?p=DIST-123" -> "games"
  const hash = rawHash.split("?")[0].toLowerCase();

  // If hash contained a query (e.g. #games?p=DIST-DWCH7C), normalize hash cleanly to #games
  if (rawHash.includes("?")) {
    const cleanHash = hash ? `#${hash}` : "";
    const cleanPath = window.location.pathname;
    window.history.replaceState(null, "", `${cleanPath}${cleanHash}`);
  }

  // 1. Pathname navigation
  const blog = parseBlogPath(path);
  if (blog) return blog;
  if (path === "/register" || path === "/register/") {
    window.location.href = APP_REGISTER_URL;
    return { view: "register", path: PATHS.register };
  }
  if (path === "/download" || path === "/download/") {
    return { view: "download", path: PATHS.download };
  }
  if (path !== "/" && path !== "/index.html") {
    return { view: "not-found", path };
  }

  // 2. Hash legacy fallback (e.g. #register -> redirect cleanly to /register)
  if (hash === "register") {
    window.location.href = APP_REGISTER_URL;
    return { view: "register", path: PATHS.register };
  }
  if (hash === "download") {
    window.history.replaceState({ view: "download" }, "", PATHS.download);
    return { view: "download", path: PATHS.download };
  }
  if (hash === "home" || hash === "top") {
    return { view: "home", path: PATHS.home };
  }
  if (hash && hash !== "") {
    return { view: "home", path: PATHS.home, section: hash };
  }

  return { view: "home", path: PATHS.home };
}

/** Keep head tags in step with in-app navigation (the build writes the initial ones). */
function applySeo(path: string) {
  const seo = getSeo(path);
  document.title = seo.title;
  const set = (selector: string, attr: string, value: string) =>
    document.head.querySelector(selector)?.setAttribute(attr, value);
  set('meta[name="description"]', "content", seo.description);
  set('meta[name="robots"]', "content", seo.noindex ? "noindex" : "index, follow, max-image-preview:large");
  set('link[rel="canonical"]', "href", seo.canonical);
}

function scrollToId(id: string, behavior: ScrollBehavior = "smooth") {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior, block: "start" });
    return true;
  }
  return false;
}

export function RouterProvider({
  children,
  initialPath,
}: {
  children: React.ReactNode;
  initialPath?: string;
}) {
  const [route, setRoute] = useState<Route>(() => parseLocation(initialPath));
  const { view, path } = route;
  const pendingSection = useRef<string | null>(null);

  // Synchronize state on popstate & hashchange
  useEffect(() => {
    const apply = () => {
      const next = parseLocation();
      if (next.view === "home" && next.section) {
        pendingSection.current = next.section;
      }
      setRoute(next);
    };

    window.addEventListener("hashchange", apply);
    window.addEventListener("popstate", apply);
    return () => {
      window.removeEventListener("hashchange", apply);
      window.removeEventListener("popstate", apply);
    };
  }, []);

  // Update title & handle section scrolling
  useEffect(() => {
    applySeo(path);
    if (view !== "home") {
      // Keep deep links to an article heading (#section) working
      if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const target = pendingSection.current;
    pendingSection.current = null;
    if (target) {
      const t = setTimeout(() => scrollToId(target), 80);
      return () => clearTimeout(t);
    }
  }, [view, path]);

  const navigate = useCallback((to: RoutePath) => {
    if (to === "/register") {
      window.location.href = APP_REGISTER_URL;
      return;
    }

    const next: Route =
      parseBlogPath(to) ??
      (to === "/download"
        ? { view: "download", path: PATHS.download }
        : { view: "home", path: PATHS.home });

    if (window.location.pathname !== next.path) {
      window.history.pushState({ view: next.view }, "", next.path);
    }
    setRoute(next);

    if (to === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  const goToSection = useCallback((id: string) => {
    setRoute({ view: "home", path: PATHS.home });

    if (window.location.pathname !== "/") {
      window.history.pushState({ view: "home" }, "", `/#${id}`);
    } else {
      window.location.hash = `#${id}`;
    }

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      pendingSection.current = id;
    }
  }, []);

  return (
    <RouterContext.Provider value={{ view, path, navigate, goToSection }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useWinlyRouter(): WinlyRouter {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useWinlyRouter must be used inside RouterProvider");
  return ctx;
}
