import { BlogLink } from "@/components/blog/BlogLink";
import { PostCard } from "@/components/blog/PostCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { posts } from "@/lib/blog";

export function LatestGuides() {
  return (
    <section aria-labelledby="guides-heading" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="guides-heading"
          title="Game Guides"
          description="How each platform works, how to log in, and what to check before you play."
        />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <li key={post.slug}>
              <PostCard post={post} level={3} />
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-lg">
          <BlogLink
            href="/blog/"
            className="font-semibold text-gold underline underline-offset-4 hover:text-gold-light"
          >
            See all guides
          </BlogLink>
        </p>
      </div>
    </section>
  );
}
