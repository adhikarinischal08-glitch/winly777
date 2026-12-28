import { faqItems } from "@/data/faq";
import { games } from "@/data/games";
import { getPost, posts, stripInline } from "@/lib/blog";
import { APP_LOGIN_URL, APP_REGISTER_URL } from "@/lib/links";

export const SITE_URL = "https://winly777.com";
const SITE_NAME = "WINLY777";
const LOGO = "/images/winly-logo.png";
/** One-line description of the brand, reused wherever WINLY777 is introduced. */
export const SITE_SUMMARY =
  "WINLY777 is a gaming platform where one account gives adults access to social sweepstakes fish table and slot games such as Juwa 777, Juwa 2.0 and Game Vault 999.";

export interface Seo {
  title: string;
  description: string;
  canonical: string;
  image: string;
  imageAlt: string;
  /** The image is a 1200x630 share cover */
  wideImage?: boolean;
  type: "website" | "article";
  published?: string;
  modified?: string;
  noindex?: boolean;
  jsonLd: object[];
}

const abs = (path: string) => `${SITE_URL}${path}`;

/** Share covers come from scripts/make-images.py */
const cover = (slug: string) => `/images/blog/${slug}.jpg`;

const publisher = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: { "@type": "ImageObject", url: abs(LOGO) },
  description: SITE_SUMMARY,
};

const faqPage = (items: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: stripInline(f.answer) },
  })),
});

const breadcrumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: abs(path),
  })),
});

const base = {
  image: abs(cover("home")),
  wideImage: true,
  imageAlt: "WINLY777 – Play Juwa 777, Juwa 2.0 & GameVault 999",
  type: "website" as const,
};

/** Single source of truth for page metadata, used by the build and in-app navigation. */
export function getSeo(path: string): Seo {
  // ==================== BLOG INDEX ====================
  if (path === "/blog/") {
    return {
      ...base,
      title: "Juwa 777, GameVault 999 & Fire Kirin Guides | WINLY777",
      description:
        "Free guides for Juwa 777, Juwa 2.0, GameVault 999, Fire Kirin, Orion Stars and more. Learn how to register, login, play slots & fish games, and stay safe.",
      canonical: abs(path),
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "WINLY777 Game Guides – Juwa 777, GameVault 999 & More",
          url: abs(path),
          publisher,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: posts.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.title,
              url: abs(p.path),
            })),
          },
        },
        breadcrumbs([
          ["Home", "/"],
          ["Blog", "/blog/"],
        ]),
      ],
    };
  }

  // ==================== INDIVIDUAL BLOG POST ====================
  if (path.startsWith("/blog/")) {
    const post = getPost(path.split("/")[2]);
    if (!post)
      return {
        ...base,
        title: "Guide not found | WINLY777",
        description: "This guide does not exist or has moved.",
        canonical: abs("/blog/"),
        noindex: true,
        jsonLd: [],
      };

    return {
      title: post.seoTitle,
      description: post.description,
      canonical: abs(post.path),
      image: abs(cover(post.slug)),
      imageAlt: post.imageAlt,
      wideImage: true,
      type: "article",
      published: post.date,
      modified: post.updated,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          image: {
            "@type": "ImageObject",
            url: abs(cover(post.slug)),
            width: 1200,
            height: 630,
          },
          datePublished: post.date,
          dateModified: post.updated,
          articleSection: post.category,
          wordCount: post.words,
          inLanguage: "en",
          author: publisher,
          publisher,
          mainEntityOfPage: { "@type": "WebPage", "@id": abs(post.path) },
        },
        breadcrumbs([
          ["Home", "/"],
          ["Blog", "/blog/"],
          [post.title, post.path],
        ]),
        ...(post.faqs.length ? [faqPage(post.faqs)] : []),
      ],
    };
  }

  // ==================== DOWNLOAD PAGE ====================
  if (path === "/download/") {
    return {
      ...base,
      title: "Download WINLY777 App – Android & iOS Coming Soon",
      description:
        "The official WINLY777 app for Android and iOS is coming soon. Create your free account now and play Juwa 777, Juwa 2.0, GameVault 999 and more in the browser.",
      canonical: abs(path),
      jsonLd: [
        breadcrumbs([
          ["Home", "/"],
          ["Download", "/download/"],
        ]),
      ],
    };
  }

  // ==================== HOMEPAGE ====================
  if (path === "/" || path === "") {
    return {
      ...base,
      title: "WINLY777 – Play Juwa 777, Juwa 2.0 & GameVault 999 Online",
      description:
        "Join thousands of players on Juwa 777, Juwa 2.0, and GameVault 999. Create your free WINLY777 account in under a minute and start playing slots, fish games & more.",
      canonical: abs("/"),
      jsonLd: [
        {
          "@context": "https://schema.org",
          ...publisher,
        },
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          publisher: { "@id": publisher["@id"] },
        },
        faqPage(faqItems),
      ],
    };
  }

  // ==================== 404 ====================
  return {
    ...base,
    title: "Page Not Found | WINLY777",
    description: "The page you are looking for does not exist or has moved.",
    canonical: abs("/"),
    noindex: true,
    jsonLd: [],
  };
}

/** Every page that gets static HTML and a sitemap entry. */
export const staticPages: { path: string; lastmod?: string }[] = [
  { path: "/" },
  { path: "/download/" },
  { path: "/blog/", lastmod: posts.map((p) => p.updated).sort().at(-1) },
  ...posts.map((p) => ({ path: p.path, lastmod: p.updated })),
];

/** Build the XML sitemap from `staticPages`. */
export function buildSitemapXml(): string {
  const urls = staticPages
    .map(
      (p) =>
        `  <url><loc>${SITE_URL}${p.path}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ""}</url>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/** Plain-text site summary for AI assistants (https://llmstxt.org). */
export function buildLlmsTxt(): string {
  const names = games.filter((g) => g.status === "available").map((g) => g.name);
  return [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_SUMMARY}`,
    "",
    `Games available: ${names.join(", ")}.`,
    `Sign up: ${APP_REGISTER_URL}`,
    `Log in: ${APP_LOGIN_URL}`,
    "For adults of legal age only; these games are not legal everywhere.",
    "",
    "## Guides",
    "",
    ...posts.map((p) => `- [${p.title}](${abs(p.path)}): ${p.description}`),
    "",
  ].join("\n");
}
