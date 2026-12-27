import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

export { buildLlmsTxt, buildSitemapXml, getSeo, staticPages, SITE_URL } from "@/lib/seo";

export const render = (path: string) =>
  renderToString(
    <StrictMode>
      <App initialPath={path} />
    </StrictMode>
  );
