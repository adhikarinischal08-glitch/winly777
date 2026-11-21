"use client";

import { AppDownloadHero } from "@/components/download/AppDownloadHero";
import { DownloadFeatures } from "@/components/download/DownloadFeatures";
import { AppPreview } from "@/components/download/AppPreview";
import { DownloadCta } from "@/components/download/DownloadCta";

/**
 * Download view — standalone app marketing page.
 * The "Coming Soon" modal state lives inside AppDownloadHero.
 */
export function DownloadView() {
  return (
    <div className="flex flex-col">
      <AppDownloadHero />
      <DownloadFeatures />
      <AppPreview />
      <DownloadCta />
    </div>
  );
}
