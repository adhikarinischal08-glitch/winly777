"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

export type View = "home" | "register" | "download";

export interface WinlyRouter {
  view: View;
  /** Navigate between views: '/', '/register', '/download' */
  navigate: (to: "/" | "/register" | "/download") => void;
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

function parseLocation(defaultView?: View): { view: View; section?: string } {
  if (typeof window === "undefined") return { view: defaultView || "home" };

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
  if (path.endsWith("/register") || path.endsWith("/register/")) {
    window.location.href = "https://app.winly777.com/#/login";
    return { view: "register" };
  }
  if (path.endsWith("/download") || path.endsWith("/download/")) {
    return { view: "download" };
  }

  // 2. Hash legacy fallback (e.g. #register -> redirect cleanly to /register)
  if (hash === "register") {
    window.location.href = "https://app.winly777.com/#/login";
    return { view: "register" };
  }
  if (hash === "download") {
    window.history.replaceState({ view: "download" }, "", `/download`);
    return { view: "download" };
  }
  if (hash === "home" || hash === "top") {
    return { view: "home" };
  }
  if (hash && hash !== "") {
    return { view: "home", section: hash };
  }

  return { view: defaultView || "home" };
}

const VIEW_TITLES: Record<View, string> = {
  home: "WINLY777 | Gaming & Entertainment Platform",
  register: "Create Your Account | WINLY777",
  download: "Download the App | WINLY777",
};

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
  defaultView,
}: {
  children: React.ReactNode;
  defaultView?: View;
}) {
  const [view, setView] = useState<View>(() => parseLocation(defaultView).view);
  const pendingSection = useRef<string | null>(null);

  // Synchronize state on popstate & hashchange
  useEffect(() => {
    const apply = () => {
      const { view: v, section } = parseLocation(defaultView);
      if (v === "home" && section) {
        pendingSection.current = section;
      }
      setView(v);
    };

    window.addEventListener("hashchange", apply);
    window.addEventListener("popstate", apply);
    return () => {
      window.removeEventListener("hashchange", apply);
      window.removeEventListener("popstate", apply);
    };
  }, [defaultView]);

  // Update title & handle section scrolling
  useEffect(() => {
    document.title = VIEW_TITLES[view] || VIEW_TITLES.home;
    if (view !== "home") {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    const target = pendingSection.current;
    pendingSection.current = null;
    if (target) {
      const t = setTimeout(() => scrollToId(target), 80);
      return () => clearTimeout(t);
    }
  }, [view]);

  const navigate = useCallback((to: "/" | "/register" | "/download") => {
    if (to === "/register") {
      window.location.href = "https://app.winly777.com/#/login";
      return;
    }

    const targetView: View = to === "/download" ? "download" : "home";

    setView(targetView);

    const targetPath = to;

    if (window.location.pathname !== targetPath) {
      window.history.pushState({ view: targetView }, "", targetPath);
    }

    if (to === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, []);

  const goToSection = useCallback((id: string) => {
    setView("home");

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
    <RouterContext.Provider value={{ view, navigate, goToSection }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useWinlyRouter(): WinlyRouter {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useWinlyRouter must be used inside RouterProvider");
  return ctx;
}
