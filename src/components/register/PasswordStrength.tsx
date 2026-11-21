"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface PasswordStrengthProps {
  password: string;
}

interface PasswordRule {
  id: string;
  label: string;
  test: (value: string) => boolean;
}

const RULES: PasswordRule[] = [
  { id: "length", label: "6+ characters", test: (v) => v.length >= 6 },
  { id: "letter", label: "Letter included", test: (v) => /[a-zA-Z]/.test(v) },
  { id: "number", label: "Number included", test: (v) => /[0-9]/.test(v) },
];

function strengthLabel(passed: number): string {
  if (passed <= 1) return "Weak";
  if (passed === 2) return "Good";
  return "Strong";
}

/**
 * Live password checklist: 3-segment strength bar + animated rule rows.
 * Uses CSS transitions/animations so state is always rendered correctly.
 */
export function PasswordStrength({ password }: PasswordStrengthProps) {
  const passed = RULES.reduce(
    (count, rule) => count + (rule.test(password) ? 1 : 0),
    0
  );
  const label = strengthLabel(passed);
  const labelStrong = passed >= 2;

  return (
    <div className="mt-2.5 rounded-lg border border-border/70 bg-surface-muted/70 p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          Password Strength
        </span>
        <span
          className={cn(
            "text-xs font-semibold transition-colors duration-200",
            labelStrong ? "text-gold" : "text-muted-foreground"
          )}
        >
          {label}
        </span>
      </div>

      {/* 5-segment strength bar */}
      <div className="mt-2 flex gap-1" aria-hidden="true">
        {RULES.map((rule, index) => (
          <div
            key={rule.id}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light transition-[width] duration-300 ease-out"
              style={{ width: index < passed ? "100%" : "0%" }}
            />
          </div>
        ))}
      </div>

      {/* Rule checklist */}
      <ul className="mt-2.5 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
        {RULES.map((rule) => {
          const met = rule.test(password);
          return (
            <li
              key={rule.id}
              aria-label={`${rule.label}: ${met ? "met" : "not met"}`}
              className="flex items-center gap-2"
            >
              <span
                className={cn(
                  "grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-colors duration-200",
                  met
                    ? "border-gold bg-gold text-[#160a04]"
                    : "border-border bg-transparent text-muted-foreground"
                )}
              >
                {met ? (
                  <Check
                    className="h-2.5 w-2.5 animate-in zoom-in duration-200"
                    strokeWidth={3.5}
                    aria-hidden="true"
                  />
                ) : null}
              </span>
              <span
                className={cn(
                  "text-xs transition-colors duration-200",
                  met ? "text-foreground/90" : "text-muted-foreground"
                )}
              >
                {rule.label}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
