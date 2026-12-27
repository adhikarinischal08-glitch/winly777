// Writes one static HTML file per page, plus sitemap.xml, into dist/.
// The host serves plain files, so a URL without a file here is a 404.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const { render, getSeo, staticPages, buildSitemapXml, buildLlmsTxt } = await import(
  pathToFileURL(path.join(root, "node_modules/.winly-ssr/entry-server.js")).href
);

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function head(seo) {
  const tag = (attr, key, value) =>
    value ? `<meta ${attr}="${key}" content="${esc(value)}" />` : "";
  return [
    `<title>${esc(seo.title)}</title>`,
    tag("name", "description", seo.description),
    tag("name", "robots", seo.noindex ? "noindex" : "index, follow, max-image-preview:large"),
    `<link rel="canonical" href="${seo.canonical}" />`,
    tag("property", "og:site_name", "WINLY777"),
    tag("property", "og:type", seo.type),
    tag("property", "og:title", seo.title),
    tag("property", "og:description", seo.description),
    tag("property", "og:url", seo.canonical),
    tag("property", "og:image", seo.image),
    tag("property", "og:image:width", seo.wideImage && "1200"),
    tag("property", "og:image:height", seo.wideImage && "630"),
    tag("property", "og:image:alt", seo.imageAlt),
    tag("property", "article:published_time", seo.published),
    tag("property", "article:modified_time", seo.modified),
    tag("name", "twitter:card", seo.wideImage ? "summary_large_image" : "summary"),
    tag("name", "twitter:title", seo.title),
    tag("name", "twitter:description", seo.description),
    tag("name", "twitter:image", seo.image),
    ...seo.jsonLd.map(
      (d) =>
        `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`
    ),
  ]
    .filter(Boolean)
    .join("\n    ");
}

const template = await readFile(path.join(dist, "index.html"), "utf8");
const SEO_BLOCK = /<!--seo-->[\s\S]*?<!--\/seo-->/;
const ROOT = '<div id="root"></div>';
if (!SEO_BLOCK.test(template) || !template.includes(ROOT))
  throw new Error("dist/index.html is missing the seo markers or an empty root div");

for (const { path: url } of staticPages) {
  const html = template
    .replace(SEO_BLOCK, () => head(getSeo(url)))
    .replace(ROOT, () => `<div id="root">${render(url)}</div>`);
  const dir = path.join(dist, url);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), html);
}

const notFoundHtml = template
  .replace(SEO_BLOCK, () => head(getSeo("/404")))
  .replace(ROOT, () => `<div id="root">${render("/404")}</div>`);
await writeFile(path.join(dist, "404.html"), notFoundHtml);

await writeFile(path.join(dist, "sitemap.xml"), buildSitemapXml());
await writeFile(path.join(dist, "llms.txt"), buildLlmsTxt());
console.log(`Prerendered ${staticPages.length} pages, sitemap.xml and llms.txt`);
