"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { cn } from "@/lib/utils";

/**
 * IntersectionObserver hook driving the CSS reveal system.
 * Content always becomes visible — independent of any JS animation engine.
 */
export function useRevealVisible<T extends HTMLElement>(
  amount = 0.01,
  once = true
): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      setInView(true);
      return;
    }
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    // Safety fallback: guarantee visibility after 100ms even if observer delays
    const timer = setTimeout(() => {
      setInView(true);
    }, 100);

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            clearTimeout(timer);
            if (once) io.disconnect();
          } else if (!once) {
            setInView(false);
          }
        }
      },
      { threshold: amount, rootMargin: "100px 0px 100px 0px" }
    );
    io.observe(el);
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, [amount, once]);

  return [ref, inView];
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Delay in seconds (applied to the CSS animation) */
  delay?: number;
  /** Kept for API compatibility — the CSS system owns motion */
  y?: number;
  once?: boolean;
  amount?: number;
  duration?: number;
}

/**
 * Reusable scroll-reveal wrapper (pure CSS entrance).
 * All major sections should use this instead of duplicating animation code.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  once = true,
  amount = 0.2,
}: RevealProps) {
  const [ref, inView] = useRevealVisible<HTMLDivElement>(amount, once);
  return (
    <div
      ref={ref}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
      className={cn("reveal", inView && "in-view", className)}
    >
      {children}
    </div>
  );
}

/** Stagger container — children animate in sequence (pure CSS). */
export function Stagger({
  children,
  className,
  amount = 0.15,
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  amount?: number;
  once?: boolean;
}) {
  const [ref, inView] = useRevealVisible<HTMLDivElement>(amount, once);
  return (
    <div ref={ref} className={cn("stagger", inView && "in-view", className)}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("stagger-item", className)}>{children}</div>;
}
