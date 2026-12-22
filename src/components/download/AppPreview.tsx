
import { ChevronRight, Search } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  PhoneMockup,
  PhoneScreenHeader,
  PhoneScreenTabs,
} from "@/components/ui/PhoneMockup";
import { Reveal } from "@/components/ui/Reveal";
import { RedGlow } from "@/components/ui/effects";
import { cn } from "@/lib/utils";

const HOME_GAMES = [
  { name: "Juwa", image: "/images/games/juwa-777.webp" },
  { name: "Fire Kirin", image: "/images/games/fire-kirin.webp" },
  { name: "Cash Frenzy", image: "/images/games/cash-frenzy.webp" },
  { name: "Milky Way", image: "/images/games/milky-way-777.webp" },
];

const GAMES_LIST = [
  { name: "GameVault", image: "/images/games/game-vault-999.webp" },
  { name: "Orion Stars", image: "/images/games/orion-stars.webp" },
  { name: "Las Vegas Sweeps", image: "/images/games/las-vegas-sweeps.webp" },
  { name: "Cash Frenzy", image: "/images/games/cash-frenzy.webp" },
  { name: "Juwa 2", image: "/images/games/juwa-2-0.webp" },
];

const PROFILE_MENU = ["My Games", "Platform Info", "Support"];

/**
 * Concept-screen preview of the WINLY777 mobile experience —
 * three phone mockups (Home / Games / Profile).
 */
export function AppPreview() {

  return (
    <section
      aria-labelledby="download-preview-title"
      className="relative overflow-hidden py-20 md:py-28"
    >
      <RedGlow
        className="bottom-[-12rem] left-1/2 h-96 w-[44rem] -translate-x-1/2"
        intensity={0.22}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="download-preview-title"
          eyebrow="APP PREVIEW"
          title="A Look at What's Coming"
          description="Concept screens of the WINLY777 mobile experience. Final designs may vary."
        />

        <div className="mx-auto mt-12 grid max-w-5xl justify-items-center gap-8 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-6">
          {/* Home screen */}
          <Reveal delay={0} className="flex flex-col items-center">
            <div
              className="flex"
              style={{ transform: "perspective(1200px) rotateY(6deg)" }}
            >
              <PhoneMockup
                className="w-52 sm:w-56"
                ariaLabel="Concept screen of the WINLY777 app home tab"
              >
                <PhoneScreenHeader />
                <div className="pb-14">
                  <div className="mx-3 mt-3 rounded-xl border border-gold/20 bg-gradient-to-r from-gold/20 via-gold/10 to-transparent p-3">
                    <p className="text-[10px] font-semibold text-gold-light">
                      Your Games Hub
                    </p>
                    <p className="text-[9px] text-muted-foreground">
                      All supported games in one place
                    </p>
                  </div>
                  <div className="mx-3 mt-3 grid grid-cols-2 gap-2">
                    {HOME_GAMES.map((game) => (
                        <div
                          key={game.name}
                          className="relative aspect-square overflow-hidden rounded-lg"
                        >
                          <img
                            src={game.image}
                            alt={`Concept screen thumbnail for ${game.name}`}
                            width={320}
                            height={320}
                            loading="lazy"
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                        </div>
                    ))}
                  </div>
                </div>
                <PhoneScreenTabs active={0} />
              </PhoneMockup>
            </div>
            <h3 className="mt-4 text-center text-sm font-semibold text-foreground">
              Home
            </h3>
            <p className="mt-1 text-center text-xs text-muted-foreground">
              Your WINLY777 home screen.
            </p>
          </Reveal>

          {/* Games screen (raised on desktop) */}
          <Reveal delay={0.1} className="flex flex-col items-center">
            <div className="flex lg:-translate-y-8">
              <PhoneMockup
                className="w-52 sm:w-56"
                ariaLabel="Concept screen of the WINLY777 app games tab"
              >
                <PhoneScreenHeader />
                <div className="pb-14">
                  <div className="mx-3 mt-3 flex h-8 items-center gap-2 rounded-lg border border-border bg-surface-muted px-2.5 text-[9px] text-muted-foreground">
                    <Search className="h-3 w-3 shrink-0" aria-hidden="true" />
                    Search games…
                  </div>
                  <div className="mx-3 mt-2 flex flex-col gap-2">
                    {GAMES_LIST.map((game) => (
                      <div
                        key={game.name}
                        className="flex items-center gap-2 rounded-lg border border-border bg-surface-card p-1.5"
                      >
                        <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-md">
                          <img
                            src={game.image}
                            alt={`Concept screen thumbnail for ${game.name}`}
                            width={320}
                            height={320}
                            loading="lazy"
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                        </div>
                        <span className="flex-1 truncate text-[10px] font-medium text-foreground">
                          {game.name}
                        </span>
                        <span className="text-[8px] font-medium text-gold">
                          Available
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <PhoneScreenTabs active={1} />
              </PhoneMockup>
            </div>
            <h3 className="mt-4 text-center text-sm font-semibold text-foreground">
              Games
            </h3>
            <p className="mt-1 text-center text-xs text-muted-foreground">
              Supported game listing.
            </p>
          </Reveal>

          {/* Profile screen */}
          <Reveal delay={0.2} className="flex flex-col items-center">
            <div
              className="flex"
              style={{ transform: "perspective(1200px) rotateY(-6deg)" }}
            >
              <PhoneMockup
                className="w-52 sm:w-56"
                ariaLabel="Concept screen of the WINLY777 app profile tab"
              >
                <PhoneScreenHeader />
                <div className="pb-14">
                  <div className="mt-6 flex flex-col items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-b from-gold-light to-gold text-lg font-extrabold text-[#160a04]"
                    >
                      W
                    </span>
                    <span className="text-[11px] font-semibold text-foreground">
                      Player One
                    </span>
                    <span className="text-[9px] text-muted-foreground">
                      WINLY777 Member
                    </span>
                  </div>
                  <div className="mx-3 mt-4 flex flex-col gap-2">
                    {PROFILE_MENU.map((label) => (
                      <div
                        key={label}
                        className="flex h-9 items-center justify-between rounded-lg border border-border bg-surface-card px-3 text-[10px] text-muted-foreground"
                      >
                        {label}
                        <ChevronRight
                          className="h-3 w-3 text-gold/60"
                          aria-hidden="true"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <PhoneScreenTabs active={2} />
              </PhoneMockup>
            </div>
            <h3 className="mt-4 text-center text-sm font-semibold text-foreground">
              Profile
            </h3>
            <p className="mt-1 text-center text-xs text-muted-foreground">
              User account interface preview.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
