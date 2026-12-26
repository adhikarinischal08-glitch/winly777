"use client";

import { ArrowLeft, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/winly-button";
import { GoldGlow, GridBackground, RedGlow } from "@/components/ui/effects";
import { useWinlyRouter } from "@/components/router";

/**
 * 404 Page Not Found view rendered for unknown URLs.
 */
export function NotFoundView() {
  const { navigate } = useWinlyRouter();

  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative flex min-h-[calc(100svh-10rem)] items-center overflow-hidden py-20 md:py-28"
    >
      <GridBackground />
      <RedGlow className="-top-40 -left-40 h-[30rem] w-[30rem]" intensity={0.4} />
      <GoldGlow className="-bottom-40 -right-40 h-[28rem] w-[28rem]" intensity={0.25} />

      <div className="relative z-10 mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="font-mono text-6xl font-black tracking-tight text-gold-gradient sm:text-8xl">
          404
        </p>

        <h1
          id="not-found-heading"
          className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          Page Not Found
        </h1>

        <p className="mx-auto mt-4 max-w-md text-base text-muted-foreground leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            onClick={() => navigate("/")}
            icon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
            className="w-full sm:w-auto bg-gradient-to-r from-gold via-amber-400 to-amber-500 font-extrabold text-[#160a04] shadow-[0_0_25px_rgba(245,158,11,0.45)] hover:scale-105 hover:brightness-110 transition-all"
          >
            Back to Home
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate("/blog/")}
            icon={<BookOpen className="h-4 w-4" aria-hidden="true" />}
            className="w-full sm:w-auto border-gold/40 text-foreground hover:border-gold hover:bg-gold/10 transition-all"
          >
            Browse Guides
          </Button>
        </div>
      </div>
    </section>
  );
}
