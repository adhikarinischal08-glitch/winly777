"use client";

import { ArrowRight, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/winly-button";
import { Reveal } from "@/components/ui/Reveal";
import { GoldGlow, ParticleField, RedGlow } from "@/components/ui/effects";
import { APP_LOGIN_URL } from "@/lib/links";

/**
 * High-conversion closing call-to-action for the WINLY777 landing page.
 */
export function RegisterCta() {
  return (
    <section
      aria-labelledby="register-cta-heading"
      className="py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-r from-wine via-surface-card to-wine px-6 py-16 text-center md:py-20 shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(245,158,11,0.15)]">
            <GoldGlow
              className="-top-28 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2"
              intensity={0.3}
            />
            <RedGlow className="-bottom-36 -left-24 h-[26rem] w-[26rem]" intensity={0.4} />
            <RedGlow className="-bottom-36 -right-24 h-[26rem] w-[26rem]" intensity={0.4} />
            <ParticleField count={16} />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-bold tracking-widest text-gold uppercase shadow-[0_0_15px_rgba(245,158,11,0.3)]">
                <Sparkles className="h-3.5 w-3.5" />
                Join The Experience
              </span>

              <h2
                id="register-cta-heading"
                className="mx-auto mt-4 max-w-2xl text-balance text-3xl font-black tracking-tight text-white md:text-5xl lg:text-6xl"
              >
                Ready to Win on{" "}
                <span className="bg-gradient-to-r from-gold-light via-gold to-amber-500 bg-clip-text text-transparent">
                  WINLY777
                </span>
                ?
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-balance text-base sm:text-lg text-white/75 leading-relaxed">
                Join thousands of players enjoying Juwa 777, Juwa 2.0, and GameVault 999.
                Create your account in less than a minute and start exploring.
              </p>

              <div className="mt-8 flex justify-center">
                <Button
                  size="xl"
                  onClick={() => {
                    window.location.href = APP_LOGIN_URL;
                  }}
                  className="bg-gradient-to-r from-gold via-amber-400 to-amber-500 font-black text-[#160a04] shadow-[0_0_35px_rgba(245,158,11,0.65)] hover:scale-105 hover:brightness-110 transition-all duration-300 px-8 py-4 text-base"
                  iconRight={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
                >
                  Create Free Account
                </Button>
              </div>

              {/* Reassurance Badges */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-white/65 pt-6 border-t border-white/10">
                <span className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-gold" />
                  Instant Onboarding
                </span>
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  100% Secure Sessions
                </span>
                <span className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-gold" />
                  Unified Game Wallet
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
