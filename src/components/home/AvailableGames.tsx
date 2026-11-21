"use client";

import { useState } from "react";
import { GameCard } from "@/components/games/GameCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  games,
  gameCategories,
  type Game,
  type GameCategory,
} from "@/data/games";
import { cn } from "@/lib/utils";

type CategoryId = GameCategory["id"];

/**
 * "Available Games" section with category filter pills and a CSS-animated
 * game grid (GameCard handles its own scroll-reveal + hover lift).
 */
export function AvailableGames() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");

  const filteredGames: Game[] =
    activeCategory === "all"
      ? games
      : games.filter((g) => g.tags.includes(activeCategory));

  return (
    <section
      id="games"
      aria-labelledby="games-heading"
      className="scroll-mt-20 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="games-heading"
          eyebrow="Game Library"
          title="Available Games"
          description="Explore gaming services currently presented through WINLY777."
        />

        {/* Category filters */}
        <div
          role="group"
          aria-label="Filter games by category"
          className="mt-10 flex flex-wrap justify-center gap-2.5 md:mt-12"
        >
          {gameCategories.map((category) => {
            const active = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "min-h-11 rounded-full px-5 text-sm transition-all duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
                  active
                    ? "glow-gold bg-gold font-semibold text-[#160a04]"
                    : "border border-border text-muted-foreground hover:border-gold/40 hover:text-foreground"
                )}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <p
          className="mt-6 text-center text-xs text-muted-foreground"
          aria-live="polite"
        >
          Showing {filteredGames.length} of {games.length} titles
        </p>

        {/* Animated grid — CSS entrance on each filter change */}
        <div
          key={activeCategory}
          className="animate-in fade-in mt-8 grid grid-cols-1 gap-4 duration-300 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filteredGames.map((game) => (
            <GameCard key={game.id} game={game} className="h-full" />
          ))}
        </div>
      </div>
    </section>
  );
}
