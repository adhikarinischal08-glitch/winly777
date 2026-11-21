"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface GlowProps {
  className?: string;
  /** 0 - 1 */
  intensity?: number;
}

/**
 * Decorative blurred gold radial glow. Position with className
 * (e.g. "-top-20 -left-20 h-80 w-80"). pointer-events: none.
 */
export function GoldGlow({ className, intensity = 0.3 }: GlowProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute rounded-full blur-[90px]",
        className
      )}
      style={{
        background: `radial-gradient(circle, rgba(212,168,75,${intensity}) 0%, rgba(212,168,75,0.08) 45%, transparent 70%)`,
      }}
    />
  );
}

/** Decorative blurred deep-red radial glow. */
export function RedGlow({ className, intensity = 0.4 }: GlowProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute rounded-full blur-[100px]",
        className
      )}
      style={{
        background: `radial-gradient(circle, rgba(155,18,18,${intensity}) 0%, rgba(90,8,8,0.18) 45%, transparent 72%)`,
      }}
    />
  );
}

interface Particle {
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

interface ParticleFieldProps {
  className?: string;
  count?: number;
  gold?: boolean;
}

/** Slow drifting gold particle dots. Client-rendered to avoid SSR mismatch. */
export function ParticleField({
  className,
  count = 22,
  gold = true,
}: ParticleFieldProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const t = setTimeout(() => {
      setParticles(
        Array.from({ length: count }, () => ({
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: 1.5 + Math.random() * 3,
          duration: 6 + Math.random() * 8,
          delay: Math.random() * 5,
          opacity: 0.25 + Math.random() * 0.5,
        }))
      );
    }, 0);
    return () => clearTimeout(t);
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full animate-pulse"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            backgroundColor: gold ? "#e9bd60" : "#ffffff",
            boxShadow: gold
              ? "0 0 8px rgba(233,189,96,0.8)"
              : "0 0 8px rgba(255,255,255,0.6)",
          }}
        />
      ))}
    </div>
  );
}

/** Thin animated technical grid with a soft radial fade. */
export function GridBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        backgroundImage:
          "linear-gradient(rgba(212,168,75,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(212,168,75,0.06) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
        maskImage:
          "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 75%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 75%)",
      }}
    />
  );
}

/** Very subtle film-grain overlay. */
export function NoiseOverlay({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none z-[5] opacity-[0.05]", className)}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundSize: "180px 180px",
      }}
    />
  );
}
