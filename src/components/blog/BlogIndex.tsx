import { PostCard } from "@/components/blog/PostCard";
import { posts } from "@/lib/blog";

export function BlogIndex() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <header className="max-w-3xl">
        <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">
          Juwa, Game Vault and Fish Game Guides
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          What each platform offers, how logins and downloads work, and what to check
          before you play Juwa, Game Vault, Fire Kirin, Orion Stars and more.
        </p>
      </header>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, i) => (
          <li key={post.slug}>
            <PostCard post={post} eager={i < 3} />
          </li>
        ))}
      </ul>
    </section>
  );
}
