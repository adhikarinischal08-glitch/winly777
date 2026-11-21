"use client";

import { useEffect, useState } from "react";
import { Sparkles, X } from "lucide-react";
import { useWinlyRouter } from "@/components/router";

const STORAGE_KEY = "winly-announcement-dismissed";

export function AnnouncementBar() {
  const { navigate } = useWinlyRouter();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Deferred to avoid sync setState inside effects
    const t = setTimeout(() => {
      try {
        if (window.sessionStorage.getItem(STORAGE_KEY) === "1") {
          setDismissed(true);
        }
      } catch {
        /* storage unavailable */
      }
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const dismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* storage unavailable */
    }
  };

  if (dismissed) return null;

  return (
    <div
      className="animate-in fade-in slide-in-from-top-1 relative overflow-hidden border-b border-gold/15 bg-[linear-gradient(90deg,#170404_0%,#2a0808_50%,#170404_100%)] duration-300"
      role="region"
      aria-label="Announcement"
    >
          {/* Passing gold light */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-gold/25 to-transparent"
          />
          <div className="relative mx-auto flex max-w-7xl items-center justify-center gap-2 px-10 py-2 text-center sm:gap-3">
            <Sparkles
              className="hidden h-3.5 w-3.5 text-gold sm:block"
              aria-hidden="true"
            />
            <p className="text-xs text-secondary-foreground sm:text-sm">
              <span className="font-semibold text-gold-light">WINLY777 Mobile App</span>{" "}
              <span className="text-muted-foreground">Coming Soon</span>
              <span aria-hidden="true" className="mx-2 text-gold/60">
                •
              </span>
              <button
                onClick={() => navigate("/register")}
                className="font-semibold text-gold underline-offset-4 hover:text-gold-light hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-sm"
              >
                Register Today
              </button>
            </p>
            <button
              onClick={dismiss}
              aria-label="Dismiss announcement"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
    </div>
  );
}
