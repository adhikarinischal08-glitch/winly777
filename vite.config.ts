import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  // The SSR bundle is only an input for scripts/prerender.mjs
  build: { copyPublicDir: !isSsrBuild, emptyOutDir: true },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  server: {
    port: 3000,
    host: "0.0.0.0",
    allowedHosts: ["winly777.com", "www.winly777.com"],
  },
  preview: {
    port: 3000,
    host: "0.0.0.0",
    allowedHosts: ["winly777.com", "www.winly777.com"],
  },
}));
