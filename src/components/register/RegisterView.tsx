
"use client";

import { useEffect } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/winly-button";
import { GoldGlow, ParticleField, RedGlow } from "@/components/ui/effects";

const LOGIN_URL = "https://app.winly777.com/#/login";

/**
 * Register view — automatically redirects users to the official WINLY777 web application.
 */
export function RegisterView() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.location.href = LOGIN_URL;
    }
  }, []);

  return (
    <section
      aria-label="Redirecting to WINLY777 registration"
      className="relative flex min-h-[calc(100svh-5rem)] items-center justify-center overflow-hidden px-4 py-16"
    >
      <RedGlow className="-left-24 -top-24 h-96 w-96" intensity={0.4} />
      <GoldGlow className="-bottom-24 -right-24 h-96 w-96" intensity={0.3} />
      <ParticleField count={12} />

      <div className="relative z-10 mx-auto flex max-w-md flex-col items-center text-center">
        <Logo size="lg" />

        <div className="mt-8 flex items-center justify-center gap-3">
          <Loader2 className="h-6 w-6 animate-spin text-gold" aria-hidden="true" />
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            Redirecting to <span className="text-gold-gradient">WINLY777</span>
          </h1>
        </div>

        <p className="mt-3 text-sm text-muted-foreground">
          Transferring you to the official WINLY777 application portal...
        </p>

        <div className="mt-8">
          <a href={LOGIN_URL} className="inline-block">
            <Button
              size="lg"
              iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Click here if not redirected automatically
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
