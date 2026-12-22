import { ArrowRight } from "lucide-react";
import { BlogLink } from "@/components/blog/BlogLink";
import type { BlogPost } from "@/lib/blog";

interface PostCardProps {
  post: BlogPost;
  level?: 2 | 3;
  /** Set on cards visible without scrolling, so the image is not delayed */
  eager?: boolean;
}

export function PostCard({ post, level = 2, eager = false }: PostCardProps) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gold/20 bg-surface-card transition-colors duration-300 hover:border-gold/60 focus-within:border-gold/60">
      <div className="aspect-[16/10] overflow-hidden bg-surface-strong">
        <img
          src={post.image}
          alt={post.imageAlt}
          width={480}
          height={300}
          loading={eager ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <p className="text-xs text-muted-foreground">
          <span className="font-semibold text-gold">{post.category}</span>
          <span aria-hidden="true"> · </span>
          {post.minutes} min read
        </p>
        <Heading className="text-xl font-bold leading-snug text-foreground group-hover:text-gold-light">
          <BlogLink
            href={post.path}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {post.title}
          </BlogLink>
        </Heading>
        <p className="line-clamp-3 flex-1 text-base text-muted-foreground">{post.description}</p>
        <span
          aria-hidden="true"
          className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-gold"
        >
          Read guide <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </article>
  );
}
