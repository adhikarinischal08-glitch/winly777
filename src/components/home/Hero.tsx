
import { Gamepad2, Smartphone, Zap, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/winly-button";
import {
  GoldGlow,
  GridBackground,
  ParticleField,
  RedGlow,
} from "@/components/ui/effects";
import {
  PhoneMockup,
} from "@/components/ui/PhoneMockup";
import { useWinlyRouter } from "@/components/router";
import { games, type Game } from "@/data/games";
import { cn } from "@/lib/utils";
import { APP_LOGIN_URL } from "@/lib/links";

/* ------------------------------- helpers ------------------------------- */

function byId(id: string): Game {
  return games.find((g) => g.id === id) ?? games[0];
}

interface FloatingGameCardProps {
  game: Game;
  className?: string;
  delay?: number;
  slow?: boolean;
}

function FloatingGameCard({
  game,
  className,
  delay = 0,
  slow = false,
}: FloatingGameCardProps) {
  return (
    <div
      aria-hidden="true"
      style={{ animationDelay: `${delay}s` }}
      className={cn(
        "absolute z-10 flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-2 pr-3 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md",
        slow ? "animate-float-slow" : "animate-float",
        className
      )}
    >
      <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
        <img src={game.image} alt="" width={40} height={40} className="absolute inset-0 h-full w-full object-cover" />
      </span>
      <span className="whitespace-nowrap text-xs font-semibold text-foreground">
        {game.name}
      </span>
    </div>
  );
}

interface TrustCardProps {
  icon: LucideIcon;
  title: string;
  text: string;
  className?: string;
  delay?: number;
}

function TrustCard({ icon: Icon, title, text, className, delay = 0 }: TrustCardProps) {
  return (
    <div
      aria-hidden="true"
      style={{ animationDelay: `${delay}s` }}
      className={cn(
        "absolute z-10 hidden max-w-[190px] animate-float-slow items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md md:flex",
        className
      )}
    >
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-gold/25 bg-gold/10 text-gold">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="flex flex-col">
        <span className="text-xs font-semibold text-foreground">{title}</span>
        <span className="text-[11px] leading-snug text-muted-foreground">{text}</span>
      </span>
    </div>
  );
}

/* ------------------------------ hero visual ---------------------------- */

function HeroVisual() {
  return (
    <div className="relative h-[420px] w-full sm:h-[520px] lg:h-[600px]">
      <div className="animate-in fade-in zoom-in-[0.97] h-full w-full duration-700">
        <div className="relative h-full w-full">
          {/* Rotating gold rings behind the phone */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[19rem] w-[19rem] -translate-x-1/2 -translate-y-1/2 sm:h-[24rem] sm:w-[24rem] lg:h-[28rem] lg:w-[28rem]"
          >
            <div className="animate-spin-slower absolute inset-0 rounded-full border-2 border-dashed border-gold/30" />
            <div className="absolute inset-5 rounded-full border border-gold/10" />
            <div className="absolute inset-10 rounded-full bg-gold/5 blur-2xl" />
          </div>

          {/* Phone with full-screen WINLY777 app homepage image */}
          <div className="absolute inset-0 flex items-center justify-center">
            <PhoneMockup
              className="w-56 sm:w-64 lg:w-72"
              ariaLabel="WINLY777 app preview showing the mobile app homepage"
            >
              <img
                src="/images/app-homepage.webp"
                alt="WINLY777 app homepage preview"
                width={361}
                height={774}
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </PhoneMockup>
          </div>

          {/* Floating game cards */}
          <FloatingGameCard game={byId("juwa")} className="-left-1 top-8 sm:left-0" delay={0} />
          <FloatingGameCard
            game={byId("gamevault")}
            className="left-0 top-[54%] hidden sm:flex"
            delay={1.2}
            slow
          />
          <FloatingGameCard game={byId("firekirin")} className="-right-1 bottom-10 sm:right-0" delay={0.6} />

          {/* Trust mini-cards */}
          <TrustCard
            icon={Gamepad2}
            title="Multiple Games"
            text="One WINLY777 account."
            className="right-0 top-4"
            delay={0.4}
          />
          <TrustCard
            icon={Zap}
            title="Fast Registration"
            text="Get started in minutes."
            className="bottom-4 left-2 sm:left-4"
            delay={1.1}
          />
          <TrustCard
            icon={Smartphone}
            title="Mobile Ready"
            text="Apps coming soon."
            className="-right-1 top-[46%] hidden lg:flex"
            delay={1.7}
          />
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- hero -------------------------------- */

export function Hero() {
  const { navigate, goToSection } = useWinlyRouter();

  return (
    <section id="home" aria-labelledby="home-heading" className="relative overflow-hidden">
      <div className="relative flex min-h-[calc(100svh-5rem)] items-center py-14 sm:py-16">
        <GridBackground />
        <RedGlow className="-top-48 -left-48 h-[36rem] w-[36rem]" intensity={0.45} />
        <GoldGlow className="-bottom-52 -right-40 h-[30rem] w-[30rem]" intensity={0.28} />
        <ParticleField className="hidden sm:block" count={18} />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-12 xl:gap-16">
            {/* Copy */}
            <div className="flex flex-col">
              <div className="animate-in fade-in slide-in-from-bottom-3 duration-500">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_8px_rgba(212,168,75,0.9)]"
                  />
                  Welcome to WINLY777
                </span>
              </div>

              <h1
                id="home-heading"
                className="animate-in fade-in slide-in-from-bottom-4 mt-6 text-4xl font-bold tracking-tight text-foreground duration-600 [animation-delay:120ms] sm:text-5xl lg:text-6xl xl:text-7xl"
              >
                <span className="block">Play Juwa </span>
                <span className="block">&amp; Game Vault </span>
                <span className="block text-gold-gradient">Online</span>
              </h1>

              <p className="animate-in fade-in slide-in-from-bottom-4 mt-5 max-w-xl text-base text-muted-foreground duration-600 [animation-delay:220ms] md:text-lg">
                Your games, your points, one platform. Use one WINLY777 account for Juwa
                777, Juwa 2.0 and GameVault 999, and read our guides to Fire Kirin, Orion
                Stars, Milky Way and more.
              </p>

              <div className="animate-in fade-in slide-in-from-bottom-4 mt-8 flex flex-col gap-4 duration-600 [animation-delay:320ms]">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button
                    size="lg"
                    onClick={() => {
                      window.location.href = APP_LOGIN_URL;
                    }}
                    className="w-full sm:w-auto bg-gradient-to-r from-gold via-amber-400 to-amber-500 font-extrabold text-[#160a04] shadow-[0_0_25px_rgba(245,158,11,0.5)] hover:scale-105 hover:brightness-110 transition-all"
                  >
                    Register Now
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => goToSection("games")}
                    className="w-full sm:w-auto border-gold/40 text-foreground hover:border-gold hover:bg-gold/10 transition-all"
                  >
                    Explore Games
                  </Button>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-gold/90">
                  <Smartphone className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>Native Mobile Apps Coming Soon on iOS & Android</span>
                </div>

                {/* Trust and reassurance bullet points */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 border-t border-white/10 text-xs text-white/60">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
                    Sign Up in Your Browser
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_6px_rgba(245,158,11,0.9)]" />
                    One Account, Multiple Games
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
                    Instant Game Wallet
                  </span>
                </div>
              </div>
            </div>

            {/* Visual */}
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
