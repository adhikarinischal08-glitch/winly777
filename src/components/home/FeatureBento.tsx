
import {
  LayoutGrid,
  MonitorSmartphone,
  Smartphone,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { games, type Game } from "@/data/games";
import { cn } from "@/lib/utils";

const byId = (id: string): Game =>
  games.find((g) => g.id === id) ?? games[0];

const COLLAGE_GAMES: Game[] = ["juwa", "firekirin", "orionstars", "cashfrenzy"].map(
  byId
);

function IconChip({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-gold/20 bg-gold/10 text-gold">
      <Icon className="h-5 w-5" aria-hidden="true" />
    </span>
  );
}

function CardShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-gradient-to-b from-[#140924]/90 to-[#0d031a]/95 p-6 shadow-lg backdrop-blur-md transition-all duration-300 hover:border-gold/40 hover:shadow-[0_12px_40px_rgba(245,158,11,0.12)] hover:-translate-y-1",
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * Bento-style feature grid highlighting the platform's core capabilities.
 */
export function FeatureBento() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-20 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="features-heading"
          eyebrow="Platform Features"
          title="Everything You Need in One Platform"
          description="A focused set of capabilities that keep your games, profile, and next steps in one place."
        />

        <Stagger className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-16 md:gap-6 lg:grid-cols-4">
          {/* Large card — game collage */}
          <StaggerItem className="h-full sm:col-span-2 lg:col-span-2 lg:row-span-2">
            <CardShell>
              <div className="flex items-start gap-3">
                <IconChip icon={LayoutGrid} />
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    All Your Games in One Place
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Browse every supported platform from a single, clean dashboard.
                  </p>
                </div>
              </div>
              <div className="grid flex-1 grid-cols-2 gap-2 sm:gap-3">
                {COLLAGE_GAMES.map((game) => (
                  <div
                    key={game.id}
                    className="group/shot relative aspect-[4/3] overflow-hidden rounded-lg border border-white/5 bg-surface-strong"
                  >
                    <img
                      src={game.image}
                      alt={`${game.name} preview artwork`}
                      width={640}
                      height={640}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover/shot:scale-105"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-2.5 pb-1.5 pt-5 text-xs font-semibold text-white">
                      {game.name}
                    </span>
                  </div>
                ))}
              </div>
            </CardShell>
          </StaggerItem>

          {/* Medium card — mobile coming soon */}
          <StaggerItem className="h-full sm:col-span-2 lg:col-span-2">
            <CardShell>
              <div className="flex items-start gap-3">
                <IconChip icon={Smartphone} />
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Mobile Experience Coming Soon
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    A dedicated WINLY777 app is in development for both major
                    mobile platforms.
                  </p>
                </div>
              </div>
              <div className="mt-auto flex flex-wrap gap-2">
                <span className="rounded-full border border-gold/25 bg-gold/5 px-3.5 py-1.5 text-xs font-medium text-gold-light">
                  Android — Coming Soon
                </span>
                <span className="rounded-full border border-gold/25 bg-gold/5 px-3.5 py-1.5 text-xs font-medium text-gold-light">
                  iOS — Coming Soon
                </span>
              </div>
            </CardShell>
          </StaggerItem>

          {/* Small card — fast registration */}
          <StaggerItem className="h-full">
            <CardShell>
              <IconChip icon={Zap} />
              <h3 className="text-lg font-semibold text-foreground">
                Fast Registration
              </h3>
              <p className="text-sm text-muted-foreground">
                Clean and easy onboarding.
              </p>
            </CardShell>
          </StaggerItem>

          {/* Small card — responsive design */}
          <StaggerItem className="h-full">
            <CardShell>
              <IconChip icon={MonitorSmartphone} />
              <h3 className="text-lg font-semibold text-foreground">
                Responsive Design
              </h3>
              <p className="text-sm text-muted-foreground">
                Desktop, tablet, and mobile.
              </p>
            </CardShell>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
