"use client";

import { useEffect, useRef, useState } from "react";
import {
  ExternalLink,
  type LucideIcon,
  Gamepad2,
  KeyRound,
  LogIn,
  Sparkles,
  Trophy,
  UserPlus,
  Wallet,
} from "lucide-react";
import { GoldGlow, GridBackground, RedGlow } from "@/components/ui/effects";
import { cn } from "@/lib/utils";
import { APP_LOGIN_URL } from "@/lib/links";

interface StepData {
  number: string;
  shortTitle: string;
  title: string;
  badge: string;
  description: string;
  tags: string[];
  image: string;
  icon: LucideIcon;
}

const STEPS: StepData[] = [
  {
    number: "01",
    shortTitle: "Register",
    title: "Register Your Account",
    badge: "Quick Onboarding",
    description:
      "Get started by filling out your basic registration details on the WINLY777 web platform. The process takes less than a minute — one unified account for all sweepstakes games.",
    tags: ["Fast Sign-up", "Secure", "Instant Access"],
    image: "/images/howitwork/register.webp",
    icon: UserPlus,
  },
  {
    number: "02",
    shortTitle: "Login",
    title: "Login to WINLY777 Portal",
    badge: "Secure Portal",
    description:
      "Sign in with your credentials at app.winly777.com from any device. Clean, modern dashboard with 24/7 secure session management.",
    tags: ["Cross-Device", "Secure Session", "Web App"],
    image: "/images/howitwork/login.webp",
    icon: LogIn,
  },
  {
    number: "03",
    shortTitle: "Claim Bonus",
    title: "Claim Your Sign-Up & Daily Bonus",
    badge: "Welcome Rewards",
    description:
      "Collect your welcome bonus instantly upon joining. Unlock daily login streak rewards — free points to explore games risk-free.",
    tags: ["Welcome Bonus", "Daily Perks", "Free Credits"],
    image: "/images/howitwork/signupbonus.webp",
    icon: Sparkles,
  },
  {
    number: "04",
    shortTitle: "Add Money",
    title: "Add Money to Your Wallet",
    badge: "Gold Points · Wallet Funding",
    description:
      "Load funds and convert to Gold Points instantly. Fast deposits keep your balance ready with real-time sync across all games.",
    tags: ["Gold Points", "Instant Top-Up", "Secure Wallet"],
    image: "/images/howitwork/addmoney.webp",
    icon: Wallet,
  },
  {
    number: "05",
    shortTitle: "Choose Game",
    title: "Choose Your Favorite Game",
    badge: "Game Selection",
    description:
      "Pick from Juwa 777, Juwa 2.0, and GameVault 999 — the highest-rated sweepstakes platforms — directly from your lobby.",
    tags: ["Juwa 2.0", "Juwa 777", "GameVault 999"],
    image: "/images/howitwork/chooseyougame.webp",
    icon: Gamepad2,
  },
  {
    number: "06",
    shortTitle: "Game Account",
    title: "Create Your Game Account",
    badge: "Instant Credentials",
    description:
      "Generate and link your game credentials in a single tap. All game IDs stay organized under your master WINLY777 profile.",
    tags: ["Auto-Provisioned", "Centralized", "Instant Linking"],
    image: "/images/howitwork/gameaccount.webp",
    icon: KeyRound,
  },
  {
    number: "07",
    shortTitle: "Win & Cash Out",
    title: "Win & Cash Out Your Gold Points",
    badge: "Instant Redemption",
    description:
      "Win across your favorite games and redeem Gold Points via Cash App, Chime, or Card. Rapid payout turnaround, every time.",
    tags: ["Cash App", "Chime", "Card", "Fast Payouts"],
    image: "/images/howitwork/cashout.webp",
    icon: Trophy,
  },
];

/* ─── Mobile step card (natural scroll, no sticky) ──────────────────────── */
function MobileStepCard({ step, isLast }: { step: StepData; isLast: boolean }) {
  const Icon = step.icon;
  return (
    <div className="flex flex-col gap-4">
      <div className="relative overflow-hidden rounded-xl border border-gold/25 bg-black shadow-[0_0_30px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-1.5 border-b border-white/10 bg-surface-card/90 px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
          <span className="ml-2 flex-1 truncate text-[11px] font-medium text-muted-foreground">
            {step.shortTitle}
          </span>
          <span className="font-mono text-[10px] font-bold text-gold">{step.number}/07</span>
        </div>
        <div className="aspect-[1920/920] w-full">
          <img src={step.image} alt={step.title} width={1280} height={598} className="h-full w-full object-cover" loading="lazy" decoding="async" />
        </div>
      </div>
      <div className="px-1">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-3xl font-black bg-gradient-to-r from-gold via-amber-400 to-amber-600 bg-clip-text text-transparent select-none">
            {step.number}
          </span>
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gold/40 bg-gold/15 text-gold">
            <Icon className="h-4 w-4" />
          </div>
          <span className="rounded-full border border-gold/20 bg-gold/8 px-2.5 py-0.5 text-[11px] font-semibold text-gold">
            {step.badge}
          </span>
        </div>
        <h3 className="mt-2 text-lg font-bold text-white leading-snug">{step.title}</h3>
        <p className="mt-1.5 text-sm text-white/70 leading-relaxed">{step.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {step.tags.map((tag) => (
            <span key={tag} className="rounded-md border border-gold/20 bg-gold/5 px-2 py-0.5 text-[11px] font-medium text-gold-light/80">
              {tag}
            </span>
          ))}
        </div>
        {isLast && (
          <a
            href={APP_LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold to-amber-500 px-5 py-2.5 text-sm font-bold text-[#160a04] shadow-[0_0_15px_rgba(245,158,11,0.5)] hover:brightness-110"
          >
            Play Now on WINLY777
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>
      {!isLast && (
        <div className="flex items-center gap-3 py-1 px-1">
          <div className="h-px flex-1 bg-white/10" />
          <div className="h-4 w-px bg-gold/30" />
          <div className="h-px flex-1 bg-white/10" />
        </div>
      )}
    </div>
  );
}

/* ─── Main component ────────────────────────────────────────────────────── */
export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  // Desktop-only: drive step index from scroll position within the section
  useEffect(() => {
    let raf: number;

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (window.innerWidth < 1024) return;
        const section = sectionRef.current;
        if (!section) return;

        const rect = section.getBoundingClientRect();
        // scrollable distance = total section height − one viewport
        const scrollable = section.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return;

        // how far we've scrolled into the section (positive = scrolled in)
        const scrolled = -rect.top; // rect.top goes negative as we scroll down
        const progress = Math.max(0, Math.min(1, scrolled / scrollable));

        setActiveStepIndex(
          Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length))
        );
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const activeStep = STEPS[activeStepIndex];

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      aria-labelledby="how-it-works-heading"
      /**
       * Mobile  → auto height (natural page flow, no scroll hijacking)
       * Desktop → fixed tall height creates the scroll track:
       *   7 steps × ~43 vh each = ~300 vh scroll distance
       *   section height = 300vh scroll + 100vh viewport = 400vh
       */
      className="relative bg-surface-muted/60 lg:h-[450vh]"
    >
      <GridBackground />
      <RedGlow className="-top-32 -left-32 h-[36rem] w-[36rem]" intensity={0.35} />
      <GoldGlow className="bottom-10 -right-32 h-[34rem] w-[34rem]" intensity={0.3} />

      {/* ── MOBILE: natural flow cards ──────────────────────────────────── */}
      <div className="lg:hidden relative py-16 px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-gold uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
            How It Works
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-foreground sm:text-3xl">
            Get Started in{" "}
            <span className="bg-gradient-to-r from-gold-light via-gold to-amber-500 bg-clip-text text-transparent">
              7 Simple Steps
            </span>
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">From registration to instant cash-out.</p>
        </div>
        <div className="flex flex-col gap-8 max-w-lg mx-auto">
          {STEPS.map((step, idx) => (
            <MobileStepCard key={step.number} step={step} isLast={idx === STEPS.length - 1} />
          ))}
        </div>
      </div>

      {/* ── DESKTOP: Sticky pinned frame, one step at a time ────────────── */}
      <div className="hidden lg:block h-full">
        {/*
          This div is STICKY — it pins to the top of the viewport and stays there
          while the parent section's 400vh scroll track scrolls underneath it.
          Once the section exits the viewport the sticky releases and the next
          section scrolls in normally.
        */}
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden py-6">
          <div className="relative mx-auto w-full h-full max-w-7xl xl:max-w-[1380px] px-8 flex flex-col justify-center">

            {/* Section header — compact, always visible */}
            <div className="shrink-0 text-center mb-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-gold uppercase shadow-[0_0_12px_rgba(245,158,11,0.25)]">
                <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                How It Works
              </div>
              <h2 id="how-it-works-heading" className="mt-2 text-4xl xl:text-5xl font-black tracking-tight text-foreground">
                Get Started in{" "}
                <span className="bg-gradient-to-r from-gold-light via-gold to-amber-500 bg-clip-text text-transparent">
                  7 Simple Steps
                </span>
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Scroll to walk through every step — from registration to cash-out.
              </p>
            </div>

            {/* Two-column layout */}
            <div className="grid grid-cols-12 gap-10 xl:gap-16 items-center flex-1 min-h-0">

              {/* LEFT: crossfading window mockup */}
              <div className="col-span-7 relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 rounded-3xl bg-gradient-to-tr from-gold/20 via-purple-glow/15 to-ruby/10 blur-3xl opacity-70"
                />
                <div className="relative rounded-2xl border border-gold/35 bg-surface-card/95 p-3 xl:p-3.5 shadow-[0_0_60px_rgba(0,0,0,0.9),0_0_30px_rgba(245,158,11,0.2)] backdrop-blur-xl">
                  {/* Chrome bar */}
                  <div className="flex items-center justify-between border-b border-white/10 px-3 pb-2 pt-0.5">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-rose-500/80 shadow-[0_0_6px_rgba(239,68,68,0.5)]" />
                      <span className="h-3 w-3 rounded-full bg-amber-500/80 shadow-[0_0_6px_rgba(245,158,11,0.5)]" />
                      <span className="h-3 w-3 rounded-full bg-emerald-500/80 shadow-[0_0_6px_rgba(16,185,129,0.5)]" />
                      <span className="ml-3 text-xs font-medium text-muted-foreground">
                        WINLY777 App ·{" "}
                        <span className="text-gold font-semibold">{activeStep.shortTitle}</span>
                      </span>
                    </div>
                    <span className="font-mono text-[11px] font-bold text-gold rounded-md border border-gold/30 bg-gold/10 px-2.5 py-0.5">
                      {activeStep.number} / 07
                    </span>
                  </div>

                  {/* Screenshots — all mounted, only active is visible */}
                  <div className="relative mt-2.5 aspect-[1920/920] w-full overflow-hidden rounded-xl bg-black shadow-2xl">
                    {STEPS.map((step, idx) => {
                      const isActive = idx === activeStepIndex;
                      const isPast = idx < activeStepIndex;
                      return (
                        <div
                          key={step.number}
                          className={cn(
                            "absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)] will-change-[transform,opacity,filter]",
                            isActive
                              ? "opacity-100 scale-100 blur-0 z-10"
                              : isPast
                              ? "opacity-0 scale-[1.04] blur-[6px] z-0 pointer-events-none"
                              : "opacity-0 scale-[0.96] blur-[6px] z-0 pointer-events-none"
                          )}
                        >
                          <img
                            src={step.image}
                            alt={`${step.title} screen`}
                            className="h-full w-full object-cover"
                            width={1280}
                            height={598}
                            loading="lazy"
                            decoding="async"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                          />
                        </div>
                      );
                    })}

                    {/* Floating step badge */}
                    <div className="absolute bottom-3 left-3 z-20 flex items-center gap-2.5 rounded-xl border border-white/20 bg-black/80 px-3 py-1.5 backdrop-blur-md shadow-2xl">
                      <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gold/20 text-gold">
                        <activeStep.icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-[9px] font-mono font-bold tracking-wider text-gold uppercase">
                          Step {activeStep.number} of 07
                        </p>
                        <p className="text-xs font-bold text-white">{activeStep.shortTitle}</p>
                      </div>
                    </div>

                    {/* Progress dots */}
                    <div className="absolute bottom-3.5 right-3 z-20 flex items-center gap-1">
                      {STEPS.map((_, i) => (
                        <div
                          key={i}
                          className={cn(
                            "h-1 rounded-full transition-all duration-500",
                            i === activeStepIndex
                              ? "w-6 bg-gold shadow-[0_0_6px_rgba(245,158,11,0.9)]"
                              : i < activeStepIndex
                              ? "w-1.5 bg-gold/50"
                              : "w-1.5 bg-white/20"
                          )}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT: one step at a time, overflow hidden */}
              <div className="col-span-5 relative overflow-hidden h-[320px] xl:h-[360px]">
                {STEPS.map((step, idx) => {
                  const isActive = idx === activeStepIndex;
                  const isPast = idx < activeStepIndex;
                  const Icon = step.icon;

                  return (
                    <div
                      key={step.number}
                      className={cn(
                        // Each step absolutely positioned; only active visible
                        "absolute inset-x-0 flex flex-col gap-4",
                        "transition-all duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)] will-change-[transform,opacity]",
                        isActive
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : isPast
                          ? "opacity-0 -translate-y-16 pointer-events-none"
                          : "opacity-0 translate-y-16 pointer-events-none"
                      )}
                    >
                      {/* Number + icon + badge row */}
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-5xl xl:text-6xl font-black bg-gradient-to-br from-gold via-amber-400 to-amber-600 bg-clip-text text-transparent select-none leading-none">
                          {step.number}
                        </span>
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/40 bg-gold/15 text-gold shadow-[0_0_14px_rgba(245,158,11,0.35)]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
                          <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                          {step.badge}
                        </span>
                      </div>

                      <h3 className="text-2xl xl:text-3xl font-extrabold tracking-tight text-white leading-tight">
                        {step.title}
                      </h3>

                      <p className="text-base xl:text-lg text-white/70 leading-relaxed">
                        {step.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {step.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-gold/20 bg-gold/5 px-2.5 py-1 text-xs font-medium text-gold-light/85"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Play Now on last step */}
                      {idx === STEPS.length - 1 && (
                        <a
                          href={APP_LOGIN_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="self-start inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold to-amber-500 px-6 py-3 text-sm font-bold text-[#160a04] shadow-[0_0_20px_rgba(245,158,11,0.55)] hover:brightness-110 transition-all"
                        >
                          Play Now on WINLY777
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Scroll hint — fades out after first step */}
            <div
              className={cn(
                "absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 transition-opacity duration-700",
                activeStepIndex > 0 ? "opacity-0" : "opacity-100"
              )}
            >
              <span className="text-[11px] font-medium text-white/40 tracking-widest uppercase">Scroll</span>
              <div className="h-8 w-px bg-gradient-to-b from-gold/50 to-transparent animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
