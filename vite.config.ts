import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

/** Serve /sitemap.xml during `vite dev` using the same generator as prerender. */
function devSitemapPlugin(): Plugin {
  return {
    name: "winly-dev-sitemap",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url?.split("?")[0] !== "/sitemap.xml") return next();
        try {
          const { buildSitemapXml } = await server.ssrLoadModule("/src/lib/seo.ts");
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/xml; charset=utf-8");
          res.end(buildSitemapXml());
        } catch (err) {
          next(err);
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  // The SSR bundle is only an input for scripts/prerender.mjs
  build: { copyPublicDir: !isSsrBuild, emptyOutDir: true },
  plugins: [react(), tailwindcss(), devSitemapPlugin()],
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
