"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/winly-button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { useWinlyRouter, type View } from "@/components/router";
import { cn } from "@/lib/utils";
import { APP_LOGIN_URL } from "@/lib/links";

export interface NavItem {
  label: string;
  /** Section id (home view) */
  section?: string;
  /** Route target */
  route?: "/" | "/register" | "/download" | "/blog/";
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", route: "/" },
  { label: "Games", section: "games" },
  { label: "How It Works", section: "how-it-works" },
  { label: "FAQ", section: "faq" },
  { label: "Blog", route: "/blog/" },
];

export function Header() {
  const { view, navigate, goToSection } = useWinlyRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [spySection, setSpySection] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const hash = window.location.hash.replace(/^#\/?/, "").split("?")[0].toLowerCase();
      if (["games", "how-it-works", "faq"].includes(hash)) {
        setSpySection(hash);
      }
    }
  }, []);

  // Derived: spy only applies on the home view
  const activeSection = view === "home" ? spySection : null;

  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 16;
      setScrolled(isScrolled);
      // If user scrolls back near the top, reset section spy so Home is active
      if (view === "home" && window.scrollY < 250) {
        setSpySection(null);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [view]);

  // Lightweight scroll-spy for home sections
  useEffect(() => {
    if (view !== "home") return;

    const ids = NAV_ITEMS.filter((i) => i.section).map((i) => i.section!);
    const observer = new IntersectionObserver(
      (entries) => {
        // Only run spy check if not at top of page
        if (window.scrollY < 250) {
          setSpySection(null);
          return;
        }
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setSpySection(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -50% 0px", threshold: 0 }
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [view]);

  const handleNav = (item: NavItem) => {
    setMenuOpen(false);
    if (item.section) {
      setSpySection(item.section);
      goToSection(item.section);
    } else if (item.route) {
      if (item.route === "/") {
        setSpySection(null);
      }
      navigate(item.route);
    }
  };

  const isItemActive = (item: NavItem) => {
    if (item.route === "/") return view === "home" && !activeSection;
    if (item.route === "/blog/") return view === "blog" || view === "post";
    if (item.route) return view === (item.route.slice(1) as View);
    return view === "home" && activeSection === item.section;
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "border-b border-white/5 bg-black/75 shadow-[0_10px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8",
            scrolled ? "h-14" : "h-16 md:h-20"
          )}
        >
          <Logo
            size={scrolled ? "sm" : "md"}
            onClick={() => {
              setSpySection(null);
              navigate("/");
            }}
          />

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              // Pages are real links so crawlers can follow them; sections are buttons
              const Tag = item.route ? "a" : "button";
              return (
                <Tag
                  key={item.label}
                  href={item.route}
                  onClick={(e: React.MouseEvent) => {
                    if (item.route && (e.metaKey || e.ctrlKey || e.shiftKey)) return;
                    e.preventDefault();
                    handleNav(item);
                  }}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-lg px-4 py-2 text-sm transition-colors duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70",
                    active
                      ? "text-gold font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gold shadow-[0_0_8px_rgba(212,168,75,0.8)]"
                    />
                  ) : null}
                </Tag>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              size="sm"
              onClick={() => {
                window.location.href = APP_LOGIN_URL;
              }}
              className="hidden sm:inline-flex bg-gradient-to-r from-gold via-amber-400 to-amber-500 font-extrabold text-[#160a04] shadow-[0_0_15px_rgba(245,158,11,0.4)] hover:brightness-110 hover:scale-105 transition-all"
            >
              Register Now
            </Button>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="winly-mobile-menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-foreground transition-colors hover:border-gold/40 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        items={NAV_ITEMS}
        onNavigate={handleNav}
        onRegister={() => {
          setMenuOpen(false);
          window.location.href = APP_LOGIN_URL;
        }}
        activeChecker={isItemActive}
      />
    </>
  );
}
