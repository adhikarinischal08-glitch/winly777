"use client";

import { useState } from "react";
import { Apple, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/winly-button";
import { GoldGlow, ParticleField, RedGlow } from "@/components/ui/effects";
import {
  PhoneMockup,
  PhoneScreenHeader,
  PhoneScreenTabs,
} from "@/components/ui/PhoneMockup";
import { Reveal } from "@/components/ui/Reveal";
import { ComingSoonModal } from "@/components/download/ComingSoonModal";
import { games, type Game } from "@/data/games";
import { cn } from "@/lib/utils";

type Platform = "android" | "ios";

const byId = (id: string): Game =>
  games.find((g) => g.id === id) ?? games[0];

const SCREEN_GAMES: Game[] = ["milkyway", "lasvegassweeps", "juwa2", "cashfrenzy"].map(
  byId
);

function FloatCard({
  game,
  className,
  delay = 0,
}: {
  game: Game;
  className?: string;
  delay?: number;
}) {
  return (
    <div
      aria-hidden="true"
      style={{ animationDelay: `${delay}s` }}
      className={cn(
        "animate-float absolute z-0 flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-2 pr-3 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md",
        className
      )}
    >
      <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
        <img src={game.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      </span>
      <span className="whitespace-nowrap text-xs font-semibold text-foreground">
        {game.name}
      </span>
    </div>
  );
}

/**
 * Cinematic download promo. Both platform buttons open the shared
 * ComingSoonModal (owned by the download-view agent).
 */
export function DownloadPromo() {
  const [platform, setPlatform] = useState<Platform | null>(null);

  return (
    <section
      id="download-promo"
      aria-labelledby="download-promo-heading"
      className="scroll-mt-20 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border-strong bg-gradient-to-br from-surface-strong via-wine to-black">
            <RedGlow className="-top-28 -left-24 h-[24rem] w-[24rem]" intensity={0.45} />
            <GoldGlow className="-bottom-32 -right-24 h-[24rem] w-[24rem]" intensity={0.25} />
            <ParticleField count={16} />

            <div className="relative grid items-center gap-12 p-6 md:p-12 lg:grid-cols-2">
              {/* Phone visual */}
              <div className="relative flex h-[440px] items-center justify-center sm:h-[500px]">
                <div
                  aria-hidden="true"
                  className="absolute h-72 w-72 rounded-full border border-gold/20 sm:h-80 sm:w-80"
                >
                  <span className="absolute inset-6 rounded-full border border-gold/10" />
                  <span className="absolute inset-0 rounded-full bg-gold/5 blur-2xl" />
                </div>

                <FloatCard game={byId("juwa")} className="left-2 top-10 sm:left-10" delay={0.5} />
                <FloatCard
                  game={byId("firekirin")}
                  className="bottom-12 right-2 sm:right-10"
                  delay={1.3}
                />

                <div className="animate-float-slow relative z-10">
                  <PhoneMockup
                    className="w-56 sm:w-64"
                    ariaLabel="WINLY777 mobile app concept preview"
                  >
                    <PhoneScreenHeader title="Home" />
                    <div className="mx-3 mt-3 rounded-xl bg-gradient-to-br from-gold-light to-gold p-3 text-[#160a04] shadow-[0_6px_20px_rgba(212,168,75,0.3)]">
                      <p className="text-[11px] font-bold leading-tight">Your Games Hub</p>
                      <p className="text-[9px] font-medium leading-tight opacity-80">
                        Your platforms, one account
                      </p>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-1.5 px-3">
                      {SCREEN_GAMES.map((game) => (
                        <div
                          key={game.id}
                          className="relative aspect-[4/3] overflow-hidden rounded-lg"
                        >
                          <img
                            src={game.image}
                            alt=""
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-1.5 pb-0.5 pt-3 text-[8px] font-medium text-white">
                            {game.name}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 px-3">
                      <span className="block rounded-lg border border-gold/30 bg-gold/10 py-2 text-center text-[10px] font-semibold text-gold">
                        Register to Explore
                      </span>
                    </div>
                    <PhoneScreenTabs active={0} />
                  </PhoneMockup>
                </div>
              </div>

              {/* Copy */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                  WINLY777 Mobile
                </p>
                <h2
                  id="download-promo-heading"
                  className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
                >
                  Take WINLY777 Anywhere
                </h2>
                <p className="mt-4 max-w-lg text-base text-muted-foreground">
                  The WINLY777 mobile experience for Android and iOS is coming soon.
                  Create your account now and be ready the moment it launches.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href="/app/winly777.apk" download="winly777.apk" className="inline-block w-full sm:w-auto">
                    <Button
                      variant="secondary"
                      size="lg"
                      icon={<Smartphone className="h-4 w-4" aria-hidden="true" />}
                      className="w-full sm:w-auto"
                    >
                      Android App
                    </Button>
                  </a>
                  <Button
                    variant="secondary"
                    size="lg"
                    icon={<Apple className="h-4 w-4" aria-hidden="true" />}
                    onClick={() => {
                      alert("App coming soon for iOS");
                      setPlatform("ios");
                    }}
                    className="w-full sm:w-auto"
                  >
                    iOS App
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <ComingSoonModal
        open={platform !== null}
        onOpenChange={(open) => {
          if (!open) setPlatform(null);
        }}
        platform={platform ?? "android"}
      />
    </section>
  );
}
