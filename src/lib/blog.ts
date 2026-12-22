import { games, type Game } from "@/data/games";

/**
 * Blog posts live in src/content/blog/<slug>.md.
 * Adding a file there is enough: the index, sitemap, schema and static HTML
 * page are all derived from it at build time.
 */
export type Block =
  | { type: "h2" | "h3"; text: string; id: string }
  | { type: "p"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export interface Faq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  path: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  image: string;
  imageAlt: string;
  date: string;
  updated: string;
  order: number;
  game?: Game;
  related: string[];
  blocks: Block[];
  faqs: Faq[];
  words: number;
  minutes: number;
}

const FAQ_HEADING = "Frequently asked questions";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Remove inline Markdown (links, bold) for schema and plain-text use. */
export const stripInline = (s: string) =>
  s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");

const cells = (line: string) =>
  line
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim());

function parseBlocks(body: string): Block[] {
  return body
    .trim()
    .split(/\n\s*\n/)
    .map((chunk): Block => {
      const lines = chunk.trim().split("\n");
      const first = lines[0];
      if (first.startsWith("### "))
        return { type: "h3", text: first.slice(4), id: slugify(first.slice(4)) };
      if (first.startsWith("## "))
        return { type: "h2", text: first.slice(3), id: slugify(first.slice(3)) };
      if (first.startsWith("- "))
        return { type: "ul", items: lines.map((l) => l.replace(/^- /, "")) };
      if (/^\d+\. /.test(first))
        return { type: "ol", items: lines.map((l) => l.replace(/^\d+\. /, "")) };
      if (first.startsWith("|"))
        return { type: "table", head: cells(first), rows: lines.slice(2).map(cells) };
      return { type: "p", text: lines.join(" ") };
    });
}

/** The FAQ section is written as "### question" + one paragraph. */
function splitFaqs(blocks: Block[]): { blocks: Block[]; faqs: Faq[] } {
  const start = blocks.findIndex((b) => b.type === "h2" && b.text === FAQ_HEADING);
  if (start === -1) return { blocks, faqs: [] };
  const faqs: Faq[] = [];
  for (let i = start + 1; i < blocks.length; i += 2) {
    const q = blocks[i];
    const a = blocks[i + 1];
    if (q?.type !== "h3" || a?.type !== "p")
      throw new Error("Blog FAQ must be last and alternate ### question / paragraph");
    faqs.push({ question: q.text, answer: a.text });
  }
  return { blocks: blocks.slice(0, start), faqs };
}

function parsePost(file: string, source: string): BlogPost {
  const slug = file.split("/").pop()!.replace(/\.md$/, "");
  const match = source.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`Blog post ${slug} has no frontmatter`);
  const meta: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  for (const key of ["title", "seoTitle", "description", "category", "image", "imageAlt", "date"])
    if (!meta[key]) throw new Error(`Blog post ${slug} is missing "${key}"`);

  const words = match[2].split(/\s+/).length;
  return {
    slug,
    path: `/blog/${slug}/`,
    title: meta.title,
    seoTitle: meta.seoTitle,
    description: meta.description,
    category: meta.category,
    image: meta.image,
    imageAlt: meta.imageAlt,
    date: meta.date,
    updated: meta.updated || meta.date,
    order: Number(meta.order || 99),
    game: games.find((g) => g.id === meta.game),
    related: (meta.related || "").split(",").map((s) => s.trim()).filter(Boolean),
    words,
    minutes: Math.max(1, Math.round(words / 220)),
    ...splitFaqs(parseBlocks(match[2])),
  };
}

const files = import.meta.glob<string>("../content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const posts: BlogPost[] = Object.entries(files)
  .map(([file, source]) => parsePost(file, source))
  .sort((a, b) => b.date.localeCompare(a.date) || a.order - b.order);

export const getPost = (slug?: string) => posts.find((p) => p.slug === slug);

export const getGuideForGame = (gameId: string) =>
  posts.find((p) => p.game?.id === gameId);

export const getRelated = (post: BlogPost) =>
  post.related.map((slug) => {
    const found = getPost(slug);
    if (!found) throw new Error(`${post.slug}: unknown related post "${slug}"`);
    return found;
  });

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
