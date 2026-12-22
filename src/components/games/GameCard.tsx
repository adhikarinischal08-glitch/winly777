"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import type { Game } from "@/data/games";
import { BlogLink } from "@/components/blog/BlogLink";
import { getGuideForGame } from "@/lib/blog";
import { Button } from "@/components/ui/winly-button";
import { useRevealVisible } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import { APP_LOGIN_URL } from "@/lib/links";

interface GameCardProps {
  game: Game;
  index?: number;
  className?: string;
}

export function GameCard({ game, className }: GameCardProps) {
  const [ref, inView] = useRevealVisible<HTMLElement>(0.15);
  const guide = getGuideForGame(game.id);
  const isAvailable = game.status === "available";

  return (
    <article
      ref={ref}
      className={cn(
        "reveal group relative flex flex-col overflow-hidden rounded-2xl border bg-surface-card",
        "transition-all duration-300 ease-out will-change-transform",
        isAvailable
          ? "border-gold/30 hover:-translate-y-2 hover:border-gold/70 hover:shadow-[0_15px_40px_rgba(0,0,0,0.75),0_0_35px_rgba(245,158,11,0.2)]"
          : "border-border/50 opacity-85 hover:border-white/20 hover:opacity-100",
        "focus-within:border-gold/50",
        inView && "in-view",
        className
      )}
    >
      {/* Artwork with subtle zoom on hover */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-strong">
        <img
          src={game.image}
          alt={`${game.name} game logo`}
          width={640}
          height={640}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-surface-card via-surface-card/15 to-transparent"
        />

        {/* Status badge */}
        <span
          className={cn(
            "absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md shadow-md",
            isAvailable
              ? "border-emerald-500/40 bg-emerald-950/60 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
              : "border-white/10 bg-black/60 text-white/50"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isAvailable
                ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)] animate-pulse"
                : "bg-white/40"
            )}
          />
          {isAvailable ? "Available" : "Unavailable"}
        </span>

        {/* Hot / Featured badge for Juwa and GameVault */}
        {isAvailable && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-gold/40 bg-black/60 px-2.5 py-0.5 text-[10px] font-bold text-gold backdrop-blur-md">
            <Sparkles className="h-3 w-3" />
            Popular
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2.5 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-gold-light">
            {game.name}
          </h3>
          <span className="shrink-0 rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
            {game.category}
          </span>
        </div>

        <p className="line-clamp-2 flex-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          {game.description}
        </p>

        <div className="mt-2 flex items-center justify-between pt-2 border-t border-white/5">
          {isAvailable ? (
            <Button
              variant="gold"
              size="sm"
              onClick={() => {
                window.location.href = APP_LOGIN_URL;
              }}
              aria-label={`Play ${game.name} on WINLY777`}
              className="group/btn w-full justify-center bg-gradient-to-r from-gold via-amber-500 to-gold-dark font-bold text-[#160a04] shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:brightness-110"
              iconRight={
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              }
            >
              Play Game
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              disabled
              aria-disabled="true"
              className="w-full justify-center opacity-40 cursor-not-allowed border-white/10 text-muted-foreground"
            >
              Unavailable
            </Button>
          )}
        </div>
        {guide ? (
          <BlogLink
            href={guide.path}
            className="rounded-sm py-1 text-center text-sm text-gold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
          >
            {game.name} guide
          </BlogLink>
        ) : null}
      </div>
    </article>
  );
}
