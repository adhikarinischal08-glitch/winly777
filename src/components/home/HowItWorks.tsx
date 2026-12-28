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
import { APP_LOGIN_URL, APP_REGISTER_URL } from "@/lib/links";

const AUTOPLAY_INTERVAL_MS = 3500;

interface StepData {
  number: string;
  shortTitle: string;
  title: string;
  description: React.ReactNode;
  image: string;
  icon: LucideIcon;
}

const STEPS: StepData[] = [
  {
    number: "01",
    shortTitle: "Register",
    title: "Register Your Account",
    description:
      "Get started by filling out your basic registration details on the WINLY777 web platform. The process takes less than a minute — one unified account for all sweepstakes games.",
    image: "/images/howitwork/register.webp",
    icon: UserPlus,
  },
  {
    number: "02",
    shortTitle: "Login",
    title: "Login to WINLY777 Portal",
    description: (
      <>
        Sign in with your credentials at{" "}
        <a
          href={APP_LOGIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-gold underline underline-offset-4 hover:text-gold-light transition-colors"
        >
          WINLY777
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>{" "}
        from any device. Clean, modern dashboard with 24/7 secure session
        management.
      </>
    ),
    image: "/images/howitwork/login.webp",
    icon: LogIn,
  },
  {
    number: "03",
    shortTitle: "Claim Bonus",
    title: "Claim Your First Sign-Up",
    description:
      "Collect your welcome bonus instantly after fist deposit. Unlock daily login streak rewards — free points to explore games risk-free.",
    image: "/images/howitwork/signupbonus.webp",
    icon: Sparkles,
  },
  {
    number: "04",
    shortTitle: "Add Money",
    title: "Add Money to Your Wallet",
    description:
      "Load funds and convert to Gold Points instantly. Fast deposits keep your balance ready with real-time sync across all games.",
    image: "/images/howitwork/addmoney.webp",
    icon: Wallet,
  },
  {
    number: "05",
    shortTitle: "Choose Game",
    title: "Choose Your Favorite Game",
    description:
      "Pick from Juwa 777, Juwa 2.0, and GameVault 999 — the highest-rated smooths platforms — directly from our app.",
    image: "/images/howitwork/chooseyougame.webp",
    icon: Gamepad2,
  },
  {
    number: "06",
    shortTitle: "Game Account",
    title: "Create Your Game Account",
    description:
      "Generate and link your game credentials in a single tap. All game IDs stay organized under your master WINLY777 profile.",
    image: "/images/howitwork/gameaccount.webp",
    icon: KeyRound,
  },
  {
    number: "07",
    shortTitle: "Win & Cash Out",
    title: "Win & Cash Out Your Gold Points",
    description:
      "Win across your favorite games and redeem Gold Points via Cash App, Chime, or Card. Rapid payout turn around, every time.",
    image: "/images/howitwork/cashout.webp",
    icon: Trophy,
  },
];

/* ─── Main component ────────────────────────────────────────────────────── */
export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  // Track visibility so auto-scroll runs while the section is on screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Automatically cycle through steps while visible and not paused
  useEffect(() => {
    if (!inView || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      setActiveStepIndex((prev) => (prev + 1) % STEPS.length);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [inView, paused]);

  const activeStep = STEPS[activeStepIndex];

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      aria-labelledby="how-it-works-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
      className="relative overflow-hidden bg-surface-muted/60 py-20 md:py-28"
    >
      <GridBackground />
      <RedGlow className="-top-32 -left-32 h-[36rem] w-[36rem]" intensity={0.35} />
      <GoldGlow className="bottom-10 -right-32 h-[34rem] w-[34rem]" intensity={0.3} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center md:mb-14">
          <h2
            id="how-it-works-heading"
            className="text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            How <span className="text-gold-gradient">It Works</span>
          </h2>
        </div>

        {/* Two-column auto-advancing showcase */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* LEFT: crossfading window mockup */}
          <div className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-3xl bg-gradient-to-tr from-gold/20 via-purple-glow/15 to-ruby/10 blur-3xl opacity-70"
            />
            <div className="relative rounded-2xl border border-gold/35 bg-surface-card/95 p-2.5 sm:p-3.5 shadow-[0_0_60px_rgba(0,0,0,0.9),0_0_30px_rgba(245,158,11,0.2)] backdrop-blur-xl">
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
                <div className="absolute bottom-3.5 right-3 z-20 flex items-center gap-1.5">
                  {STEPS.map((step, i) => (
                    <button
                      key={step.number}
                      type="button"
                      aria-label={`Go to step ${step.number}: ${step.shortTitle}`}
                      aria-current={i === activeStepIndex ? "step" : undefined}
                      onClick={() => setActiveStepIndex(i)}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70",
                        i === activeStepIndex
                          ? "w-6 bg-gold shadow-[0_0_6px_rgba(245,158,11,0.9)]"
                          : i < activeStepIndex
                            ? "w-2 bg-gold/50 hover:bg-gold/80"
                            : "w-2 bg-white/25 hover:bg-white/50"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: step details (overlapping grid cells, sizes to tallest step) */}
          <div className="lg:col-span-5">
            <div className="grid overflow-hidden">
              {STEPS.map((step, idx) => {
                const isActive = idx === activeStepIndex;
                const isPast = idx < activeStepIndex;

                return (
                  <div
                    key={step.number}
                    aria-hidden={!isActive}
                    className={cn(
                      "col-start-1 row-start-1 flex flex-col justify-center gap-4",
                      "transition-all duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)] will-change-[transform,opacity]",
                      isActive
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : isPast
                          ? "opacity-0 -translate-y-8 pointer-events-none"
                          : "opacity-0 translate-y-8 pointer-events-none"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-4xl sm:text-5xl xl:text-6xl font-black bg-gradient-to-br from-gold via-amber-400 to-amber-600 bg-clip-text text-transparent select-none leading-none">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl xl:text-3xl font-extrabold tracking-tight text-white leading-tight">
                      {step.title}
                    </h3>

                    <p className="text-sm sm:text-base xl:text-lg text-white/70 leading-relaxed">
                      {step.description}
                    </p>

                    {idx === STEPS.length - 1 && (
                      <a
                        href={APP_REGISTER_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isActive ? 0 : -1}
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

            {/* Step selector pills */}
            <div
              role="tablist"
              aria-label="Select step"
              className="mt-6 flex flex-wrap items-center gap-1.5"
            >
              {STEPS.map((step, idx) => {
                const isActive = idx === activeStepIndex;
                return (
                  <button
                    key={step.number}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStepIndex(idx)}
                    className={cn(
                      "rounded-full px-3 py-1 font-mono text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70",
                      isActive
                        ? "bg-gold text-[#160a04] shadow-[0_0_12px_rgba(245,158,11,0.45)]"
                        : "border border-white/10 bg-white/5 text-white/60 hover:border-gold/40 hover:text-white"
                    )}
                  >
                    {step.number}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
