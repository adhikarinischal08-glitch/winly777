"use client";

import { Check, Download, Gamepad2 } from "lucide-react";
import { Button } from "@/components/ui/winly-button";

interface RegistrationSuccessProps {
  username?: string;
  onExploreGames: () => void;
  onDownloadApp: () => void;
}

/**
 * Shown after a successful registration POST — replaces the form.
 * Entrance uses pure CSS animations (tw-animate-css) so the success state
 * is always visible, independent of the JS animation engine's state.
 */
export function RegistrationSuccess({
  username,
  onExploreGames,
  onDownloadApp,
}: RegistrationSuccessProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-in fade-in slide-in-from-bottom-4 zoom-in-[0.98] rounded-2xl border border-border bg-surface-card p-6 duration-500 sm:p-8"
    >
      <div className="relative mx-auto h-20 w-20">
        <div
          aria-hidden="true"
          className="animate-pulse-glow absolute -inset-3 rounded-full bg-gold/25 blur-2xl"
        />
        <div className="animate-in fade-in zoom-in-50 relative grid h-20 w-20 place-items-center rounded-full border border-gold/40 bg-gold/10 duration-500">
          <Check
            className="h-9 w-9 text-gold"
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </div>
      </div>

      <h2 className="mt-6 text-center text-2xl font-bold">
        Registration Complete
      </h2>
      <p className="mt-2 text-center text-sm text-muted-foreground">
        Your WINLY777 account has been created successfully.
      </p>
      {username ? (
        <p className="mt-2 text-center text-sm font-medium text-gold">
          Welcome aboard, {username}.
        </p>
      ) : null}

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Button
          variant="gold"
          onClick={onExploreGames}
          icon={<Gamepad2 className="h-4 w-4" aria-hidden="true" />}
        >
          Explore Games
        </Button>
        <Button
          variant="outline"
          onClick={onDownloadApp}
          icon={<Download className="h-4 w-4" aria-hidden="true" />}
        >
          Download App
        </Button>
      </div>
    </div>
  );
}
