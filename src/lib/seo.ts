import { getPost, posts, stripInline } from "@/lib/blog";

export const SITE_URL = "https://winly777.com";
const SITE_NAME = "WINLY777";
const LOGO = "/images/winly-logo.png";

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
};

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

const base = { image: abs(LOGO), imageAlt: "WINLY777 crown 777 logo", type: "website" as const };

/** Single source of truth for page metadata, used by the build and in-app navigation. */
export function getSeo(path: string): Seo {
  if (path === "/blog/") {
    return {
      ...base,
      title: "Juwa, Game Vault & Fire Kirin Guides | WINLY777",
      description:
        "Plain-English guides to Juwa 777, Juwa 2.0, Game Vault 999, Fire Kirin, Orion Stars and more: login help, game types, safety checks and tips.",
      canonical: abs(path),
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "WINLY777 Game Guides",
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
        breadcrumbs([["Home", "/"], ["Blog", "/blog/"]]),
      ],
    };
  }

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
        breadcrumbs([["Home", "/"], ["Blog", "/blog/"], [post.title, post.path]]),
        ...(post.faqs.length
          ? [
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: post.faqs.map((f) => ({
                  "@type": "Question",
                  name: f.question,
                  acceptedAnswer: { "@type": "Answer", text: stripInline(f.answer) },
                })),
              },
            ]
          : []),
      ],
    };
  }

  if (path === "/download/")
    return {
      ...base,
      title: "WINLY777 App for Android and iOS: Coming Soon",
      description:
        "The WINLY777 app for Android and iOS is coming soon. See what it will include, and use your account in the browser today at app.winly777.com.",
      canonical: abs(path),
      jsonLd: [],
    };

  return {
    ...base,
    title: "WINLY777: Play Juwa 777, Juwa 2.0 & Game Vault Online",
    description:
      "One WINLY777 account for Juwa 777, Juwa 2.0 and GameVault 999. See how to register and play, and read guides to Fire Kirin, Orion Stars and more.",
    canonical: abs("/"),
    jsonLd: [
      { "@context": "https://schema.org", ...publisher },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        publisher: { "@id": publisher["@id"] },
      },
    ],
  };
}

/** Every page that gets static HTML and a sitemap entry. */
export const staticPages: { path: string; lastmod?: string }[] = [
  { path: "/" },
  { path: "/download/" },
  { path: "/blog/", lastmod: posts.map((p) => p.updated).sort().at(-1) },
  ...posts.map((p) => ({ path: p.path, lastmod: p.updated })),
];
