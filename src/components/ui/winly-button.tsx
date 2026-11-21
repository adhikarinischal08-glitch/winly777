"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type WinlyButtonVariant = "gold" | "outline" | "ghost" | "secondary";
export type WinlyButtonSize = "sm" | "md" | "lg" | "xl";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: WinlyButtonVariant;
  size?: WinlyButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
}

const variantClasses: Record<WinlyButtonVariant, string> = {
  gold: cn(
    "bg-gradient-to-b from-gold-light to-gold text-[#160a04] font-semibold border border-gold-light/60",
    "hover:from-[#f8dd94] hover:to-[#e0b558]",
    "shadow-[0_0_20px_rgba(212,168,75,0.22)] hover:shadow-[0_0_40px_rgba(255,199,0,0.32)]"
  ),
  outline: cn(
    "border border-gold/40 bg-transparent text-gold",
    "hover:bg-gold/10 hover:border-gold/70 hover:text-gold-light"
  ),
  ghost: "bg-transparent text-foreground/80 hover:text-gold hover:bg-gold/5",
  secondary: cn(
    "bg-surface-card border border-border text-foreground",
    "hover:border-gold/40 hover:bg-surface-strong"
  ),
};

const sizeClasses: Record<WinlyButtonSize, string> = {
  sm: "h-9 min-h-9 px-4 text-xs rounded-md gap-1.5",
  md: "h-11 min-h-11 px-6 text-sm rounded-lg gap-2",
  lg: "h-12 min-h-12 px-7 text-sm rounded-lg gap-2",
  xl: "h-14 min-h-14 px-8 text-base rounded-xl gap-2.5",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      className,
      variant = "gold",
      size = "md",
      loading = false,
      icon,
      iconRight,
      disabled,
      children,
      onClick,
      type = "button",
      ...props
    },
    ref
  ) {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "relative inline-flex select-none items-center justify-center whitespace-nowrap font-medium cursor-pointer",
          "transition-all duration-200 active:scale-[0.98]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
          "disabled:pointer-events-none disabled:opacity-50",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        disabled={disabled || loading}
        onClick={onClick}
        {...props}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          icon
        )}
        {children}
        {!loading && iconRight}
      </button>
    );
  }
);

