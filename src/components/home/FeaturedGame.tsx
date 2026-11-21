"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/winly-button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { RedGlow } from "@/components/ui/effects";
import { useWinlyRouter } from "@/components/router";
import { featuredGame } from "@/data/games";

const HIGHLIGHTS = [
  "Fast access",
  "Cross-device interface",
  "Simple WINLY777 registration",
  "Game support information",
];

/**
 * Spotlight panel for the featured game (GameVault).
 */
export function FeaturedGame() {
  const { navigate } = useWinlyRouter();

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="scroll-mt-20 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border-strong bg-gradient-to-br from-wine via-surface-strong to-black">
            <RedGlow className="-top-36 -right-28 h-[28rem] w-[28rem]" intensity={0.5} />
            <RedGlow className="-bottom-44 -left-32 h-[26rem] w-[26rem]" intensity={0.3} />

            <div className="relative grid items-center gap-10 p-6 md:p-10 lg:grid-cols-2 lg:gap-12 lg:p-14">
              {/* Artwork */}
              <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-gold/20 bg-surface-strong transition-shadow duration-500 hover:glow-gold-lg">
                <img
                  src={featuredGame.image}
                  alt={`${featuredGame.name} key artwork`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10"
                />
                <span className="glow-gold absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#160a04]">
                  Featured
                </span>
              </div>

              {/* Copy */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                  Featured Game
                </p>
                <h2
                  id="featured-heading"
                  className="mt-3 text-4xl font-bold tracking-tight text-foreground md:text-5xl"
                >
                  {featuredGame.name}
                </h2>
                <p className="mt-4 max-w-xl text-base text-muted-foreground">
                  {featuredGame.description} Fans love its polished lobby, quick
                  access to game rooms, and smooth performance across desktop and
                  mobile devices.
                </p>

                <Stagger className="mt-7 grid gap-3 sm:grid-cols-2" amount={0.3}>
                  {HIGHLIGHTS.map((item) => (
                    <StaggerItem key={item} className="flex items-center gap-2.5">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span className="text-sm text-foreground/90">{item}</span>
                    </StaggerItem>
                  ))}
                </Stagger>

                <div className="mt-9">
                  <Button size="lg" onClick={() => navigate("/register")}>
                    Register to Get Started
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
