import { cn } from "@/lib/utils";

interface PhoneMockupProps {
  children?: React.ReactNode;
  className?: string;
  screenClassName?: string;
  ariaLabel?: string;
}

/**
 * Reusable smartphone frame used in the hero and download visuals.
 * Pass screen content as children.
 */
export function PhoneMockup({
  children,
  className,
  screenClassName,
  ariaLabel,
}: PhoneMockupProps) {
  return (
    <div
      role="img"
      aria-label={ariaLabel ?? "WINLY777 app preview on a smartphone"}
      className={cn(
        "relative aspect-[9/19] w-60 rounded-[2.6rem] border border-white/15 bg-[#0b0b0b] p-[7px]",
        "shadow-[0_0_50px_rgba(212,168,75,0.14),0_30px_70px_rgba(0,0,0,0.85)]",
        className
      )}
    >
      {/* Side buttons */}
      <span
        aria-hidden="true"
        className="absolute -left-[2px] top-24 h-10 w-[3px] rounded-l bg-white/15"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[2px] top-28 h-14 w-[3px] rounded-r bg-white/15"
      />
      {/* Dynamic island */}
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-[14px] z-20 h-[18px] w-[86px] -translate-x-1/2 rounded-full border border-white/10 bg-black"
      />
      <div
        className={cn(
          "relative h-full w-full overflow-hidden rounded-[2.1rem] bg-surface-strong",
          screenClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}

/** Small in-phone app header used inside mockup screens. */
export function PhoneScreenHeader({ title }: { title?: string }) {
  return (
    <div className="flex items-center justify-between border-b border-white/5 px-4 pb-2.5 pt-9">
      <span className="text-[11px] font-extrabold tracking-wide">
        WINLY<span className="text-gold">777</span>
      </span>
      <span className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
        <span className="text-[9px] text-muted-foreground">{title ?? "Online"}</span>
      </span>
    </div>
  );
}

/** Bottom tab bar used inside mockup screens. */
export function PhoneScreenTabs({ active = 0 }: { active?: number }) {
  const tabs = ["Home", "Games", "Profile"];
  return (
    <div className="absolute inset-x-0 bottom-0 flex items-center justify-around border-t border-white/5 bg-black/60 px-2 py-2.5 backdrop-blur">
      {tabs.map((t, i) => (
        <span
          key={t}
          className={cn(
            "text-[9px] font-medium",
            i === active ? "text-gold" : "text-muted-foreground"
          )}
        >
          {t}
        </span>
      ))}
    </div>
  );
}
