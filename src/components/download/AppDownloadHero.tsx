
import { useState } from "react";
import { Apple, Info, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/winly-button";
import {
  GoldGlow,
  GridBackground,
  ParticleField,
  RedGlow,
} from "@/components/ui/effects";
import {
  PhoneMockup,
  PhoneScreenHeader,
  PhoneScreenTabs,
} from "@/components/ui/PhoneMockup";
import { Reveal } from "@/components/ui/Reveal";
import { ComingSoonModal, type Platform } from "@/components/download/ComingSoonModal";
import { cn } from "@/lib/utils";

interface FloatingGame {
  name: string;
  image: string;
  position: string;
  floatClass: string;
  delay: number;
}

const FLOATING_GAMES: FloatingGame[] = [
  {
    name: "Orion Stars",
    image: "/images/games/orion-stars.webp",
    position: "left-0 top-14 sm:left-4",
    floatClass: "animate-float",
    delay: 0.55,
  },
  {
    name: "Fire Kirin",
    image: "/images/games/fire-kirin.webp",
    position: "right-0 top-[46%] sm:right-2",
    floatClass: "animate-float-slow",
    delay: 0.7,
  },
  {
    name: "Cash Frenzy",
    image: "/images/games/cash-frenzy.webp",
    position: "bottom-10 left-2 sm:left-6",
    floatClass: "animate-float-slow",
    delay: 0.85,
  },
];

/**
 * Download page hero — app announcement with coming soon on multi-platform messaging.
 */
export function AppDownloadHero() {
  const [platform, setPlatform] = useState<Platform | null>(null);

  return (
    <section
      aria-label="Download the WINLY777 app"
      className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28"
    >
      {/* Decorative layers */}
      <GridBackground />
      <RedGlow className="-left-24 top-0 h-96 w-96" intensity={0.35} />
      <GoldGlow className="-right-24 bottom-0 h-96 w-96" intensity={0.3} />
      <ParticleField count={18} />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Copy + CTAs */}
        <Reveal>
          <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-transparent to-gold/70"
            />
            WINLY777 Mobile
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-l from-transparent to-gold/70"
            />
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="block text-foreground">WINLY777 App</span>
            <span className="block text-gold-gradient">
              Coming to Your Phone
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-balance text-base text-muted-foreground md:text-lg">
            We&rsquo;re preparing WINLY777 for Android and iOS. Register today
            and be first to know when the apps launch.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              variant="gold"
              size="xl"
              disabled
              icon={<Smartphone className="h-5 w-5" aria-hidden="true" />}
              className="w-full sm:w-auto opacity-90 cursor-default"
            >
              Coming Soon on Multi-Platform
            </Button>
          </div>

          <p className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
            <Info className="h-3.5 w-3.5 shrink-0 text-gold/70" aria-hidden="true" />
            Official mobile applications for Android and iOS are currently in development.
          </p>
        </Reveal>

        {/* Visual */}
        <Reveal
          delay={0.15}
          className="relative flex h-[460px] items-center justify-center sm:h-[540px]"
        >
          <RedGlow className="left-0 top-16 h-64 w-64" intensity={0.3} />
          <GoldGlow className="bottom-10 right-0 h-72 w-72" intensity={0.28} />

          {/* Rings behind the phone */}
          <div
            aria-hidden="true"
            className="absolute h-[300px] w-[300px] rounded-full border border-gold/10 sm:h-[360px] sm:w-[360px]"
          />
          <div
            aria-hidden="true"
            className="absolute h-[340px] w-[340px] rounded-full border-2 border-dashed border-gold/25 sm:h-[420px] sm:w-[420px] animate-spin-slower"
          />

          {/* Phone */}
          <div className="relative animate-float">
            <div
              className="relative"
              style={{ transform: "perspective(1200px) rotateY(-8deg)" }}
            >
              <PhoneMockup
                className="w-60 sm:w-72"
                ariaLabel="WINLY777 mobile app concept screen"
              >
                <PhoneScreenHeader />
                <div className="relative mx-auto mt-6 h-16 w-16 overflow-hidden rounded-full ring-2 ring-gold/50">
                  <img
                    src="/images/games/game-vault-999.webp"
                    alt="GameVault 999 game logo"
                    width={64}
                    height={64}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <p className="mt-3 text-center text-lg font-extrabold text-foreground">
                  WINLY<span className="text-gold">777</span>
                </p>
                <p className="mt-1 text-center text-[10px] text-muted-foreground">
                  Mobile experience coming soon
                </p>
                <div className="mx-4 mt-4 grid h-9 place-items-center rounded-lg bg-gradient-to-b from-gold-light to-gold text-[11px] font-semibold text-[#160a04]">
                  Get Notified — Register Today
                </div>
                <PhoneScreenTabs active={0} />
              </PhoneMockup>
            </div>
          </div>

          {/* Floating game cards */}
          {FLOATING_GAMES.map((game) => (
            <div
              key={game.name}
              style={{ animationDelay: `${game.delay}s` }}
              className={cn(
                "animate-in fade-in zoom-in-95 absolute z-10 duration-500",
                game.position
              )}
            >
              <div
                className={cn(
                  "flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-2 backdrop-blur",
                  game.floatClass
                )}
                style={{ animationDelay: `${game.delay}s` }}
              >
                <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg">
                  <img
                    src={game.image}
                    alt={`${game.name} game logo`}
                    width={36}
                    height={36}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <span className="text-xs font-medium text-foreground">
                  {game.name}
                </span>
              </div>
            </div>
          ))}
        </Reveal>
      </div>

      <ComingSoonModal
        open={platform !== null}
        onOpenChange={(next) => {
          if (!next) setPlatform(null);
        }}
        platform={platform ?? "android"}
      />
    </section>
  );
}
