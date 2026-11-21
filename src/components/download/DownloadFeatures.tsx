"use client";

import { Compass, Gamepad2, Smartphone, Zap, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    icon: Smartphone,
    title: "Mobile Optimized",
    description: "Designed for smaller screens.",
  },
  {
    icon: Gamepad2,
    title: "Your Favorite Games",
    description: "Access supported game listings from one interface.",
  },
  {
    icon: Zap,
    title: "Fast Experience",
    description: "Optimized modern frontend.",
  },
  {
    icon: Compass,
    title: "Easy Navigation",
    description: "Simple game discovery.",
  },
];

/**
 * "Why the app" feature grid for the download page.
 */
export function DownloadFeatures() {
  return (
    <section
      aria-labelledby="download-features-title"
      className="relative py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="download-features-title"
          eyebrow="WHY THE APP"
          title="Built for Your Pocket"
          description="Everything you love about the web platform, designed for smaller screens."
        />

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-14 md:gap-6 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <StaggerItem key={feature.title}>
              <article className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-surface-card p-6 transition-colors duration-300 hover:border-gold/40">
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 place-items-center rounded-lg border border-gold/20 bg-gold/10 text-gold"
                >
                  <feature.icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
