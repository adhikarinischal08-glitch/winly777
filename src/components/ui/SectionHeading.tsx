"use client";

import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
  className?: string;
  id?: string;
  level?: 2 | 3;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  id,
  level = 2,
}: SectionHeadingProps) {
  const Tag = level === 2 ? "h2" : "h3";
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow ? (
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
          <span className="h-px w-6 bg-gradient-to-r from-transparent to-gold/70" aria-hidden="true" />
          {eyebrow}
          <span className="h-px w-6 bg-gradient-to-l from-transparent to-gold/70" aria-hidden="true" />
        </span>
      ) : null}
      <Tag
        id={id}
        className={cn(
          "max-w-3xl text-balance font-bold tracking-tight text-foreground",
          "text-3xl md:text-4xl"
        )}
      >
        {title}
      </Tag>
      {description ? (
        <p className="max-w-2xl text-balance text-base text-muted-foreground">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
