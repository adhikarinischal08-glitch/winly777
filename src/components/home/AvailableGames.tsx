"use client";

import { GameCard } from "@/components/games/GameCard";
import { Reveal } from "@/components/ui/Reveal";
import { games } from "@/data/games";

/**
 * "Available Games" section displaying the game grid.
 */
export function AvailableGames() {
  return (
    <section
      id="games"
      aria-labelledby="games-heading"
      className="scroll-mt-20 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col items-center text-center md:mb-12">
          <h1
            id="games-heading"
            className="max-w-3xl text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            Available Games Like{" "}
            <span className="text-gold-gradient">
              JUWA, JUWA 2.0, Fire Kirin
            </span>{" "}
            and Many More on WINLY777
          </h1>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {games.map((game) => (
            <GameCard key={game.id} game={game} className="h-full" />
          ))}
        </div>
      </div>
    </section>
  );
}
