import { Fragment, type ReactNode } from "react";
import { BlogLink } from "@/components/blog/BlogLink";
import type { Block } from "@/lib/blog";

const linkClass =
  "font-medium text-gold underline underline-offset-4 hover:text-gold-light";

/** Inline Markdown: **bold** and [links](/path). */
export function Inline({ text }: { text: string }): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link)
      return (
        <BlogLink key={i} href={link[2]} className={linkClass}>
          {link[1]}
        </BlogLink>
      );
    if (part.startsWith("**"))
      return (
        <strong key={i} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function renderBlock(block: Block, key: number) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          key={key}
          id={block.id}
          className="mt-8 scroll-mt-24 text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 key={key} id={block.id} className="mt-3 scroll-mt-24 text-xl font-semibold text-foreground">
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p key={key}>
          <Inline text={block.text} />
        </p>
      );
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List
          key={key}
          className={`${block.type === "ul" ? "list-disc" : "list-decimal"} space-y-2 pl-6 marker:text-gold`}
        >
          {block.items.map((item, i) => (
            <li key={i} className="pl-1">
              <Inline text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        <div key={key} tabIndex={0} role="region" aria-label="Comparison table" className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[32rem] border-collapse text-left text-base">
            <thead className="bg-surface-strong text-foreground">
              <tr>
                {block.head.map((cell, i) => (
                  <th key={i} scope="col" className="px-4 py-3 font-semibold">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t border-border align-top">
                  {row.map((cell, i) => (
                    <td key={i} className="px-4 py-3">
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function PostBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
      {blocks.map(renderBlock)}
    </div>
  );
}
