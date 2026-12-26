"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

interface Reason {
  title: string;
  text: string;
}

const REASONS: Reason[] = [
  {
    title: "Clean & Fast Interface",
    text: "Enjoy a smooth and distraction-free experience while playing Juwa 777, Juwa 2.0, GameVault 999 and more.",
  },
  {
    title: "Wide Game Variety",
    text: "Access top social casino platforms including Juwa 777, Juwa 2.0, GameVault 999, Fire Kirin, Orion Stars and popular slots & fish games.",
  },
  {
    title: "One Simple Registration",
    text: "Create your free WINLY777 account once and instantly unlock Juwa 777, Juwa 2.0, GameVault 999 and all supported games.",
  },
  {
    title: "Mobile-Friendly Experience",
    text: "Play Juwa 777, Juwa 2.0 and GameVault 999 on Android & iOS with a smooth mobile interface designed for on-the-go gaming.",
  },
];

/**
 * Centered "Why WINLY777" value proposition block – SEO optimized.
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

        {/* Optional: Add a short SEO-friendly intro paragraph */}
        <p className="mx-auto mt-6 max-w-3xl text-center text-muted-foreground text-base md:text-lg">
          Join thousands of players on{" "}
          <strong>Juwa 777</strong>, <strong>Juwa 2.0</strong>, and{" "}
          <strong>GameVault 999</strong>. Create your free account in under a
          minute and start exploring the best social casino platforms.
        </p>

        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {REASONS.map((reason) => (
            <StaggerItem key={reason.title} className="h-full">
              <div className="flex h-full flex-col items-center gap-3.5 rounded-2xl border border-white/10 bg-gradient-to-b from-[#140924]/90 to-[#0d031a]/95 p-7 text-center shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_12px_40px_rgba(245,158,11,0.15)] group">
                <h3 className="text-lg font-bold text-foreground transition-colors group-hover:text-gold-light">
                  {reason.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {reason.text}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}