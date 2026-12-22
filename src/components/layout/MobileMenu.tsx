"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/winly-button";
import type { NavItem } from "@/components/layout/Header";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
  onNavigate: (item: NavItem) => void;
  onRegister: () => void;
  activeChecker: (item: NavItem) => boolean;
}

export function MobileMenu({
  open,
  onClose,
  items,
  onNavigate,
  onRegister,
  activeChecker,
}: MobileMenuProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Escape to close + focus management + body scroll lock
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => closeBtnRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="winly-mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      className="fixed inset-0 z-[70] lg:hidden"
    >
      {/* Backdrop */}
      <button
        aria-label="Close navigation menu"
        onClick={onClose}
        className="animate-in fade-in absolute inset-0 h-full w-full cursor-default bg-black/70 backdrop-blur-sm duration-200"
      />

      {/* Drawer */}
      <aside className="animate-in fade-in slide-in-from-right absolute right-0 top-0 flex h-full w-full max-w-sm flex-col border-l border-white/10 bg-[#0a0303] duration-300">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 right-0 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(155,18,18,0.35),transparent_70%)] blur-2xl"
        />
        <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
          <Logo size="md" onClick={() => { onClose(); onNavigate({ label: "Home", route: "/" }); }} />
          <button
            ref={closeBtnRef}
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-foreground transition-colors hover:border-gold/40 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="Mobile"
          className="flex flex-1 flex-col gap-1 overflow-y-auto px-5 py-6"
        >
          {items.map((item, i) => {
            const active = activeChecker(item);
            const Tag = item.route ? "a" : "button";
            return (
              <Tag
                key={item.label}
                href={item.route}
                onClick={(e: React.MouseEvent) => {
                  if (item.route && (e.metaKey || e.ctrlKey || e.shiftKey)) return;
                  e.preventDefault();
                  onNavigate(item);
                }}
                aria-current={active ? "page" : undefined}
                style={{ animationDelay: `${80 + i * 60}ms` }}
                className={cn(
                  "animate-in fade-in slide-in-from-right-4 flex min-h-12 items-center justify-between rounded-xl px-4 py-3 text-left text-base transition-colors duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70",
                  active
                    ? "bg-gold/10 text-gold"
                    : "text-foreground/85 hover:bg-white/5 hover:text-foreground"
                )}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_8px_rgba(212,168,75,0.9)]"
                  />
                ) : null}
              </Tag>
            );
          })}

          <div
            style={{ animationDelay: `${80 + items.length * 60}ms` }}
            className="animate-in fade-in slide-in-from-right-4 mt-6"
          >
            <Button
              size="lg"
              className="w-full bg-gradient-to-r from-gold via-amber-400 to-amber-500 font-extrabold text-[#160a04] shadow-[0_0_20px_rgba(245,158,11,0.5)] hover:brightness-110"
              onClick={onRegister}
            >
              Register Now
            </Button>
          </div>
        </nav>

        <p className="border-t border-white/5 px-5 py-4 text-center text-xs text-muted-foreground">
          WINLY777 — Gaming &amp; Entertainment Platform
        </p>
      </aside>
    </div>
  );
}
