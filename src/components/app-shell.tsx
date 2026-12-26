"use client";

import { RouterProvider, useWinlyRouter } from "@/components/router";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { NoiseOverlay } from "@/components/ui/effects";
import { HomeView } from "@/components/home/HomeView";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { BlogPostView } from "@/components/blog/BlogPostView";
import { DownloadView } from "@/components/download/DownloadView";
import { NotFoundView } from "@/components/not-found/NotFoundView";

function ShellInner() {
  const { view, path } = useWinlyRouter();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <NoiseOverlay className="pointer-events-none fixed inset-0 z-[60]" />
      {view === "download" ? <AnnouncementBar /> : null}
      <Header />
      <main
        key={path}
        id="main-content"
        className="flex-1 animate-in fade-in slide-in-from-bottom-2 duration-300"
      >
        {view === "home" ? <HomeView /> : null}
        {view === "download" ? <DownloadView /> : null}
        {view === "blog" ? <BlogIndex /> : null}
        {view === "post" ? <BlogPostView slug={path.split("/")[2]} /> : null}
        {view === "not-found" ? <NotFoundView /> : null}
      </main>
      <Footer />
    </div>
  );
}

export function AppShell({ initialPath }: { initialPath?: string }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <ShellInner />
    </RouterProvider>
  );
}
