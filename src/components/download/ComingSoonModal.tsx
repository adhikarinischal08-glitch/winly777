"use client";

import { useCallback, useEffect, useId, useRef } from "react";
import { Apple, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/winly-button";
import { GoldGlow } from "@/components/ui/effects";
import { useWinlyRouter } from "@/components/router";

export type Platform = "android" | "ios";

export interface ComingSoonModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  platform: Platform;
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

const PLATFORM_CONTENT: Record<
  Platform,
  { title: string; description: string }
> = {
  android: {
    title: "Android App Coming Soon",
    description:
      "The WINLY777 Android app is currently being prepared. Check back soon for the official release.",
  },
  ios: {
    title: "App Coming Soon for iOS",
    description:
      "The WINLY777 iOS app is currently under development. Check back soon for the official release.",
  },
};

/**
 * Accessible "Coming Soon" dialog for the download page.
 * CSS-animated modal — Escape closes, focus is trapped inside the panel,
 * body scroll is locked while open, focus is restored on close.
 */
export function ComingSoonModal({
  open,
  onOpenChange,
  platform,
}: ComingSoonModalProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const { goToSection } = useWinlyRouter();

  const content = PLATFORM_CONTENT[platform];

  // Focus management + body scroll lock while open.
  useEffect(() => {
    if (!open) return;
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;

    const focusTimer = setTimeout(() => {
      confirmRef.current?.focus();
    }, 60);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      previouslyFocusedRef.current?.focus?.();
    };
  }, [open]);

  // Escape to close + simple focus trap (Tab cycles within the panel).
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onOpenChange(false);
        return;
      }

      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;

      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeElement = document.activeElement;
      const activeInside =
        activeElement instanceof HTMLElement && panel.contains(activeElement);

      if (event.shiftKey) {
        if (activeElement === first || !activeInside) {
          event.preventDefault();
          last.focus();
        }
      } else if (activeElement === last || !activeInside) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  const handleExploreGames = useCallback(() => {
    onOpenChange(false);
    // Give the home view a moment to mount before scrolling to its section.
    setTimeout(() => goToSection("games"), 60);
  }, [onOpenChange, goToSection]);

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        role="presentation"
        className="animate-in fade-in fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm duration-200"
        onClick={() => onOpenChange(false)}
      />

      {/* Panel */}
      <div className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center">
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="animate-in fade-in zoom-in-95 slide-in-from-bottom-4 pointer-events-auto relative w-[calc(100vw-2rem)] max-w-md overflow-hidden rounded-2xl border border-gold/25 bg-surface-card p-6 shadow-[0_0_60px_rgba(212,168,75,0.15),0_40px_80px_rgba(0,0,0,0.8)] duration-300 md:p-8"
        >
              {/* Decorative layers */}
              <GoldGlow
                className="-right-20 -top-24 h-56 w-56"
                intensity={0.22}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent"
              />

              <div className="relative flex flex-col items-center text-center">
                <span
                  aria-hidden="true"
                  className="grid h-14 w-14 place-items-center rounded-full border border-gold/40 bg-gold/10"
                >
                  {platform === "ios" ? (
                    <Apple className="h-6 w-6 text-gold" />
                  ) : (
                    <Smartphone className="h-6 w-6 text-gold" />
                  )}
                </span>

                <h2
                  id={titleId}
                  className="mt-5 text-xl font-bold tracking-tight text-foreground md:text-2xl"
                >
                  {content.title}
                </h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  {content.description}
                </p>

                <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
                  <Button
                    ref={confirmRef}
                    variant="gold"
                    className="w-full sm:w-auto"
                    onClick={() => onOpenChange(false)}
                  >
                    Got It
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto"
                    onClick={handleExploreGames}
                  >
                    Explore Games
                  </Button>
                </div>
              </div>
        </div>
      </div>
    </>
  );
}
