"use client";

import { useState } from "react";
import { ExternalLink, Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqItems } from "@/data/faq";
import { cn } from "@/lib/utils";

/**
 * Accessible FAQ accordion with interactive links and smooth expandable transitions.
 */
export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const renderAnswer = (answer: string) => {
    if (answer.includes("app.winly.com") || answer.includes("app.winly777.com")) {
      return (
        <span className="inline-flex items-center gap-1.5 flex-wrap">
          <span>Go to</span>
          <a
            href="https://app.winly777.com/#/login"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-gold underline hover:text-gold-light transition-colors"
          >
            app.winly777.com <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </span>
      );
    }
    if (answer.includes("How It Works")) {
      return (
        <span>
          Check the{" "}
          <a
            href="#how-it-works"
            className="font-bold text-gold underline hover:text-gold-light transition-colors"
          >
            How It Works section
          </a>{" "}
          for account creation.
        </span>
      );
    }
    if (answer.includes("Games section")) {
      return (
        <span>
          Use the{" "}
          <a
            href="#games"
            className="font-bold text-gold underline hover:text-gold-light transition-colors"
          >
            Games section
          </a>{" "}
          on the landing page.
        </span>
      );
    }
    return answer;
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="faq-heading"
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Quick answers about the WINLY777 platform."
        />

        <div className="mx-auto mt-12 max-w-3xl divide-y divide-white/5 rounded-2xl border border-gold/20 bg-surface-card/90 shadow-[0_10px_35px_rgba(0,0,0,0.5)] backdrop-blur-md md:mt-14 overflow-hidden">
          {faqItems.map((item, i) => {
            const open = openIndex === i;
            return (
              <div
                key={item.question}
                className={cn(
                  "transition-colors duration-200",
                  open ? "bg-white/[0.02]" : "hover:bg-white/[0.01]"
                )}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-question-${i}`}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className={cn(
                      "flex min-h-14 w-full items-center justify-between gap-4 px-6 py-4 text-left text-base font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70",
                      open ? "text-gold" : "text-foreground hover:text-gold-light"
                    )}
                  >
                    <span>{item.question}</span>
                    <span
                      className={cn(
                        "grid h-7 w-7 shrink-0 place-items-center rounded-lg border transition-all duration-300",
                        open
                          ? "border-gold/40 bg-gold/20 text-gold shadow-[0_0_10px_rgba(245,158,11,0.4)]"
                          : "border-white/10 bg-white/5 text-muted-foreground"
                      )}
                    >
                      <Plus
                        aria-hidden="true"
                        className={cn(
                          "h-4 w-4 transition-transform duration-300",
                          open && "rotate-45"
                        )}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-question-${i}`}
                  aria-hidden={!open}
                  className={cn(
                    "grid transition-all duration-300 ease-in-out",
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">
                      {renderAnswer(item.answer)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
