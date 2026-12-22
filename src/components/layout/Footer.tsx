"use client";

import { useState } from "react";
import { Apple, Smartphone } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Logo } from "@/components/ui/Logo";
import { BlogLink } from "@/components/blog/BlogLink";
import { useWinlyRouter } from "@/components/router";
import { posts } from "@/lib/blog";
import { APP_LOGIN_URL } from "@/lib/links";

type RouteTarget = "/" | "/register" | "/download";

interface FooterLink {
  label: string;
  section?: string;
  route?: RouteTarget;
}

const platformLinks: FooterLink[] = [
  { label: "Home", route: "/" },
  { label: "Games", section: "games" },
  { label: "Register", route: "/register" },
  { label: "FAQ", section: "faq" },
];

const LEGAL_CONTENT: Record<
  "terms" | "privacy",
  { title: string; body: string[] }
> = {
  terms: {
    title: "Terms of Service",
    body: [
      "WINLY777 is a gaming and entertainment platform interface that presents supported game experiences to registered users.",
      "By creating an account you confirm that the information you provide is accurate and that you are of legal age to use entertainment services in your jurisdiction.",
      "Accounts are for personal use only. WINLY777 may update these terms from time to time, and continued use of the platform means you accept the updated terms.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    body: [
      "We collect only the information needed to operate your WINLY777 account, such as your name, username, email address, mobile number, and country.",
      "Your information is never sold to third parties. It is used solely to provide and improve the WINLY777 platform experience.",
      "You may request information about, or the removal of, your account data at any time by contacting platform support.",
    ],
  },
};

export function Footer() {
  const { navigate, goToSection } = useWinlyRouter();
  const [legalDoc, setLegalDoc] = useState<"terms" | "privacy" | null>(null);
  const content = legalDoc ? LEGAL_CONTENT[legalDoc] : null;

  const handleLink = (l: FooterLink) => {
    if (l.route === "/register") {
      window.location.href = APP_LOGIN_URL;
      return;
    }
    if (l.section) goToSection(l.section);
    else if (l.route) navigate(l.route);
  };

  return (
    <footer className="relative mt-auto border-t border-white/5 bg-[#0a0202]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-5 lg:px-8 lg:py-16">
        {/* Brand */}
        <div className="flex flex-col gap-4 lg:col-span-2 lg:max-w-sm">
          <Logo size="lg" />
          <p className="text-sm leading-relaxed text-muted-foreground">
            A modern gaming and entertainment platform. Discover supported games,
            create your account, and stay ready for the upcoming mobile apps.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-muted px-3 py-2 text-xs text-muted-foreground">
              <Smartphone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              Android — Coming Soon
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-muted px-3 py-2 text-xs text-muted-foreground">
              <Apple className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              iOS — Coming Soon
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav aria-label="Footer">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Platform
          </h2>
          <ul className="flex flex-col gap-2.5">
            {platformLinks.map((l) => (
              <li key={l.label}>
                <button
                  onClick={() => handleLink(l)}
                  className="rounded-sm text-sm text-muted-foreground transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Guides */}
        <nav aria-label="Game guides">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Guides
          </h2>
          <ul className="flex flex-col gap-2.5">
            {posts
              .filter((p) => p.game)
              .map((p) => (
                <li key={p.slug}>
                  <BlogLink
                    href={p.path}
                    className="rounded-sm text-sm text-muted-foreground transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
                  >
                    {p.game!.name}
                  </BlogLink>
                </li>
              ))}
            <li>
              <BlogLink
                href="/blog/"
                className="rounded-sm text-sm text-gold transition-colors hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
              >
                All guides
              </BlogLink>
            </li>
          </ul>
        </nav>

        {/* Legal */}
        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Legal
          </h2>
          <ul className="flex flex-col gap-2.5">
            <li>
              <button
                onClick={() => setLegalDoc("terms")}
                className="rounded-sm text-sm text-muted-foreground transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
              >
                Terms of Service
              </button>
            </li>
            <li>
              <button
                onClick={() => setLegalDoc("privacy")}
                className="rounded-sm text-sm text-muted-foreground transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
              >
                Privacy Policy
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>© WINLY777. All rights reserved.</p>
          <p>Gaming &amp; Entertainment Platform</p>
        </div>
      </div>

      {/* Legal dialog */}
      <Dialog open={legalDoc !== null} onOpenChange={(o) => !o && setLegalDoc(null)}>
        <DialogContent className="max-w-lg border-border bg-surface-card">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-foreground">
              {content?.title}
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              WINLY777 — Gaming &amp; Entertainment Platform
            </DialogDescription>
          </DialogHeader>
          <div className="flex max-h-[50vh] flex-col gap-3 overflow-y-auto text-sm leading-relaxed text-muted-foreground">
            {content?.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </footer>
  );
}
