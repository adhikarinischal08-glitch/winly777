"use client";

import { games } from "@/data/games";

/**
 * Slim band under the hero: "Supported Games" label plus a full-width
 * marquee of game-name pills (pauses on hover/focus).
 */
export function GameMarquee() {
  const names = games.map((g) => g.name);

  return (
    <section
      aria-label="Supported games"
      className="relative border-y border-border/70 bg-surface-muted/40 py-10 md:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          <span
            aria-hidden="true"
            className="h-px w-6 bg-gradient-to-r from-transparent to-gold/70"
          />
          Supported Games
          <span
            aria-hidden="true"
            className="h-px w-6 bg-gradient-to-l from-transparent to-gold/70"
          />
        </p>
      </div>

      {/* Accessible list of every supported game */}
      <p className="sr-only">Supported games include: {names.join(", ")}.</p>

      <div aria-hidden="true" className="group relative mt-8 overflow-hidden">
        <div className="animate-marquee flex w-max items-center group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex items-center gap-3 pr-3">
              {games.map((game) => (
                <li
                  key={`${copy}-${game.id}`}
                  className="flex items-center gap-2 rounded-full border border-border bg-surface-card px-5 py-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_6px_rgba(212,168,75,0.8)]"
                  />
                  <span className="whitespace-nowrap text-sm text-foreground/90">
                    {game.name}
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-24" />
      </div>
    </section>
  );
}
