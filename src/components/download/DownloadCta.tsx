"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/winly-button";
import { Reveal } from "@/components/ui/Reveal";
import { GoldGlow, ParticleField, RedGlow } from "@/components/ui/effects";
import { useWinlyRouter } from "@/components/router";
import { APP_REGISTER_URL } from "@/lib/links";

/**
 * Closing CTA for the download page — routes to the register view
 * while the mobile apps are still in preparation.
 */
export function DownloadCta() {
  const { navigate } = useWinlyRouter();

  return (
    <section aria-label="Get started with WINLY777" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-gold/25 bg-gradient-to-b from-surface-strong to-black px-6 py-14 text-center md:py-16">
            {/* Decorative layers */}
            <GoldGlow className="left-1/2 top-[-8rem] h-72 w-[36rem] -translate-x-1/2" intensity={0.24} />
            <RedGlow className="bottom-[-9rem] left-1/2 h-72 w-[36rem] -translate-x-1/2" intensity={0.28} />
            <ParticleField count={14} />

            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Want to <span className="text-gold-gradient">Get Started Today</span>?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-balance text-base text-muted-foreground">
                The web platform is available while the apps are being prepared.
              </p>
              <div className="mt-8 flex justify-center">
                <Button
                  variant="gold"
                  size="xl"
                  iconRight={
                    <ArrowRight
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  }
                  onClick={() => {
                    window.location.href = APP_REGISTER_URL;
                  }}
                >
                  Register Now
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
