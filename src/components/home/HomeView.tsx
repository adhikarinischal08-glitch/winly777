"use client";

import { Hero } from "@/components/home/Hero";
import { GameMarquee } from "@/components/home/GameMarquee";
import { AvailableGames } from "@/components/home/AvailableGames";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FeatureBento } from "@/components/home/FeatureBento";
import { WhyWinly } from "@/components/home/WhyWinly";
import { LatestGuides } from "@/components/home/LatestGuides";
import { FaqSection } from "@/components/home/FaqSection";
import { RegisterCta } from "@/components/home/RegisterCta";

/**
 * Home view — composed landing-page sections.
 * Order: Hero, GameMarquee, AvailableGames, HowItWorks,
 * FeatureBento, WhyWinly, LatestGuides, FaqSection, RegisterCta.
 */
export function HomeView() {
  return (
    <div className="flex flex-col">
      <Hero />
      <GameMarquee />
      <AvailableGames />
      <HowItWorks />
      <FeatureBento />
      <WhyWinly />
      <LatestGuides />
      <FaqSection />
      <RegisterCta />
    </div>
  );
}
