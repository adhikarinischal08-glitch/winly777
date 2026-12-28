import { Button } from "@/components/ui/winly-button";
import {
  GoldGlow,
  GridBackground,
  ParticleField,
  RedGlow,
} from "@/components/ui/effects";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { APP_REGISTER_URL } from "@/lib/links";

/* ------------------------------ hero visual ---------------------------- */

function HeroVisual() {
  return (
    <div className="relative h-[420px] w-full sm:h-[520px] lg:h-[600px]">
      <div className="animate-in fade-in zoom-in-[0.97] h-full w-full duration-700">
        <div className="relative h-full w-full">
          {/* Phone with full-screen WINLY777 app homepage image */}
          <div className="absolute inset-0 flex items-center justify-center">
            <PhoneMockup
              className="w-56 sm:w-64 lg:w-72"
              ariaLabel="WINLY777 app preview showing Juwa 777, Juwa 2.0 and GameVault 999"
            >
              <img
                src="/images/app-homepage.webp"
                alt="WINLY777 app – Play Juwa 777, Juwa 2.0, GameVault 999 and more"
                width={361}
                height={774}
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </PhoneMockup>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- hero -------------------------------- */

export function Hero() {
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
              <h1
                id="home-heading"
                className="animate-in fade-in slide-in-from-bottom-4 text-4xl font-bold tracking-tight text-foreground duration-600 [animation-delay:120ms] sm:text-5xl lg:text-6xl xl:text-7xl"
              >
                Play Juwa 777, Juwa 2.0, GameVault 999 & More
              </h1>

              <p className="animate-in fade-in slide-in-from-bottom-4 mt-5 max-w-xl text-base text-muted-foreground duration-600 [animation-delay:220ms] md:text-lg">
                Create one free WINLY777 account and instantly access{" "}
                <strong>Juwa 777</strong>, <strong>Juwa 2.0</strong>,{" "}
                <strong>GameVault 999</strong>, Fire Kirin, Orion Stars, Milky Way and more.
                Join thousands of players in under a minute.
              </p>

              <div className="animate-in fade-in slide-in-from-bottom-4 mt-8 flex flex-col gap-3 duration-600 [animation-delay:320ms] sm:flex-row">
                <Button
                  size="lg"
                  onClick={() => {
                    window.location.href = APP_REGISTER_URL;
                  }}
                  className="w-full sm:w-auto bg-gradient-to-r from-gold via-amber-400 to-amber-500 font-extrabold text-[#160a04] shadow-[0_0_25px_rgba(245,158,11,0.5)] hover:scale-105 hover:brightness-110 transition-all"
                >
                  Create Free Account
                </Button>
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