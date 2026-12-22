"use client";

import { cn } from "@/lib/utils";
import { useWinlyRouter } from "@/components/router";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  onClick?: () => void;
  interactive?: boolean;
}

const sizeMap = {
  sm: { icon: 32, text: "text-lg", gap: "gap-2" },
  md: { icon: 40, text: "text-xl", gap: "gap-2.5" },
  lg: { icon: 54, text: "text-3xl", gap: "gap-3" },
};

/**
 * Official WINLY777 Brand Logo component utilizing the custom gold crown 777 emblem.
 * Clicking the logo redirects to the homepage.
 */
export function Logo({
  className,
  size = "md",
  showText = true,
  onClick,
  interactive = true,
}: LogoProps) {
  let router: ReturnType<typeof useWinlyRouter> | null = null;
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    router = useWinlyRouter();
  } catch {
    router = null;
  }

  const config = sizeMap[size];

  const handleClick = () => {
    if (!interactive) return;
    if (onClick) {
      onClick();
    } else if (router?.navigate) {
      router.navigate("/");
    }
  };

  return (
    <span
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (interactive && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          handleClick();
        }
      }}
      className={cn(
        "inline-flex select-none items-center font-black tracking-tight",
        interactive && "cursor-pointer rounded-md transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70",
        config.gap,
        className
      )}
    >
      <span className="relative flex shrink-0 overflow-hidden rounded-xl border border-gold/40 shadow-[0_0_15px_rgba(234,179,8,0.35)] transition-transform duration-300 hover:scale-105">
        <img
          src="/images/winly-logo.webp"
          alt="WINLY777 Crown 777 Logo"
          width={config.icon}
          height={config.icon}
          className="object-cover"
        />
      </span>
      {showText && (
        <span aria-hidden="true" className={cn("font-extrabold tracking-wide", config.text)}>
          <span className="bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(245,158,11,0.4)]">
            WINLY
          </span>
          <span className="ml-1 bg-gradient-to-r from-red-500 via-rose-400 to-amber-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(239,68,68,0.6)]">
            777
          </span>
        </span>
      )}
      <span className="sr-only">WINLY777 Gaming Platform — go to homepage</span>
    </span>
  );
}
