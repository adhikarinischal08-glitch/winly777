"use client";

import { RouterProvider, useWinlyRouter, type View } from "@/components/router";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { NoiseOverlay } from "@/components/ui/effects";
import { HomeView } from "@/components/home/HomeView";
import { RegisterView } from "@/components/register/RegisterView";
import { DownloadView } from "@/components/download/DownloadView";

function ShellInner() {
  const { view } = useWinlyRouter();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <NoiseOverlay className="pointer-events-none fixed inset-0 z-[60]" />
      <AnnouncementBar />
      <Header />
      <main
        key={view}
        id="main-content"
        className="flex-1 animate-in fade-in slide-in-from-bottom-2 duration-300"
      >
        {view === "home" ? <HomeView /> : null}
        {view === "register" ? <RegisterView /> : null}
        {view === "download" ? <DownloadView /> : null}
      </main>
      <Footer />
    </div>
  );
}

export function AppShell({ defaultView }: { defaultView?: View }) {
  return (
    <RouterProvider defaultView={defaultView}>
      <ShellInner />
    </RouterProvider>
  );
}
