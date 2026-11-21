"use client";

import {
  Gamepad2,
  Smartphone,
  Sparkles,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

interface Reason {
  icon: LucideIcon;
  title: string;
  text: string;
}

const REASONS: Reason[] = [
  {
    icon: Sparkles,
    title: "Clean Interface",
    text: "No complicated navigation.",
  },
  {
    icon: Gamepad2,
    title: "Game Variety",
    text: "Multiple supported entertainment platforms.",
  },
  {
    icon: UserPlus,
    title: "One Registration",
    text: "Simple WINLY777 onboarding.",
  },
  {
    icon: Smartphone,
    title: "Mobile Experience",
    text: "Android and iOS interfaces are planned.",
  },
];

/**
 * Centered "Why WINLY777" value proposition block.
 */
export function WhyWinly() {
  return (
    <section
      aria-labelledby="why-winly-heading"
      className="bg-surface-muted/40 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="why-winly-heading"
          eyebrow="Why WINLY777"
          title={
            <>
              Built for a Better{" "}
              <span className="text-gold-gradient">Gaming Experience</span>
            </>
          }
        />

        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {REASONS.map((reason) => (
            <StaggerItem key={reason.title} className="h-full">
              <div className="flex h-full flex-col items-center gap-3.5 rounded-2xl border border-white/10 bg-gradient-to-b from-[#140924]/90 to-[#0d031a]/95 p-7 text-center shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_12px_40px_rgba(245,158,11,0.15)] group">
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/20 via-gold/10 to-transparent text-gold shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-transform duration-300 group-hover:scale-110">
                  <reason.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-foreground transition-colors group-hover:text-gold-light">
                  {reason.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{reason.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
