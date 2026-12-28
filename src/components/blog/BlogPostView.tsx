import { BlogLink } from "@/components/blog/BlogLink";
import { Inline, PostBody } from "@/components/blog/PostBody";
import { PostCard } from "@/components/blog/PostCard";
import { formatDate, getPost, getRelated, type BlogPost } from "@/lib/blog";
import { APP_REGISTER_URL } from "@/lib/links";

const LAW_URL =
  "https://www.venable.com/insights/publications/2026/05/states-escalate-crackdown-on-sweepstakes-casinos";

const inlineLink = "text-gold underline underline-offset-4 hover:text-gold-light";

/** Availability comes from src/data/games.ts, so guides update when a game goes live. */
function PlayBox({ post }: { post: BlogPost }) {
  const live = post.game ? post.game.status === "available" : true;
  return (
    <aside className="mt-12 rounded-2xl border border-gold/30 bg-surface-card p-6 sm:p-8">
      <h2 className="text-2xl font-bold">
        {post.game && live
          ? `${post.game.name} is available on WINLY777`
          : post.game
            ? `${post.game.name} is not on WINLY777 yet`
            : "Play on WINLY777"}
      </h2>
      <p className="mt-2 text-lg text-muted-foreground">
        {live
          ? "Create one WINLY777 account, then set up your game account from the lobby."
          : "You can play Juwa 777, Juwa 2.0 and GameVault 999 with one WINLY777 account today."}
      </p>
      <a
        href={APP_REGISTER_URL}
        className="mt-5 inline-flex h-12 items-center justify-center rounded-lg bg-gradient-to-r from-gold via-amber-400 to-amber-500 px-7 text-base font-bold text-[#160a04] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        Register or log in
      </a>
    </aside>
  );
}

function BeforeYouPlay() {
  return (
    <section aria-labelledby="before-you-play" className="mt-10 border-t border-border pt-8">
      <h2 id="before-you-play" className="text-xl font-bold">
        Before you play
      </h2>
      <p className="mt-2 text-base text-muted-foreground">
        These games are for adults of legal age only, and they are not legal everywhere.
        Several US states, including California, Connecticut, Indiana, Maine, Montana, New
        Jersey, New York and Oklahoma, passed laws against online sweepstakes casinos in
        2025 and 2026 (
        <a href={LAW_URL} target="_blank" rel="noopener noreferrer" className={inlineLink}>
          legal summary
        </a>
        ). Check the rules where you live. Only spend what you can afford to lose. In the
        US, free and confidential help is available at{" "}
        <a href="tel:18004262537" className={inlineLink}>
          1-800-GAMBLER
        </a>
        .
      </p>
    </section>
  );
}

export function BlogPostView({ slug }: { slug: string }) {
  const post = getPost(slug);

  if (!post)
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-4xl font-bold">Guide not found</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          This guide does not exist or has moved.{" "}
          <BlogLink href="/blog/" className={inlineLink}>
            See all guides
          </BlogLink>
        </p>
      </section>
    );

  const sections = post.blocks.flatMap((b) => (b.type === "h2" ? [b] : []));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      <article className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap gap-2">
            <li>
              <BlogLink href="/" className="hover:text-gold">Home</BlogLink>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <BlogLink href="/blog/" className="hover:text-gold">Blog</BlogLink>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              {post.game?.name ?? post.category}
            </li>
          </ol>
        </nav>

        <header className="mt-6">
          <h1 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-base text-muted-foreground">
            By WINLY777<span aria-hidden="true"> · </span>
            Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
            <span aria-hidden="true"> · </span>
            {post.minutes} min read
          </p>
        </header>

        <img
          src={post.image}
          alt={post.imageAlt}
          width={640}
          height={320}
          fetchPriority="high"
          className="mt-8 aspect-[2/1] w-full rounded-2xl border border-gold/20 bg-black object-contain"
        />

        {sections.length || post.faqs.length ? (
          <nav aria-labelledby="toc-heading" className="my-8 rounded-xl border border-border bg-surface-muted p-5">
            <h2 id="toc-heading" className="text-lg font-semibold">In this guide</h2>
            <ul className="mt-3 grid gap-x-6 gap-y-2 text-base sm:grid-cols-2">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-muted-foreground underline-offset-4 hover:text-gold hover:underline">
                    {s.text}
                  </a>
                </li>
              ))}
              {post.faqs.length ? (
                <li>
                  <a href="#questions" className="text-muted-foreground underline-offset-4 hover:text-gold hover:underline">
                    Frequently asked questions
                  </a>
                </li>
              ) : null}
            </ul>
          </nav>
        ) : null}

        <PostBody blocks={post.blocks} />

        {post.faqs.length ? (
          <section aria-labelledby="questions" className="mt-12">
            <h2 id="questions" className="scroll-mt-24 text-2xl font-bold tracking-tight md:text-3xl">
              Frequently asked questions
            </h2>
            <dl className="mt-5 divide-y divide-border border-y border-border">
              {post.faqs.map((f) => (
                <div key={f.question} className="py-5">
                  <dt className="text-lg font-semibold text-foreground">{f.question}</dt>
                  <dd className="mt-2 text-lg leading-relaxed text-muted-foreground">
                    <Inline text={f.answer} />
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        <PlayBox post={post} />
        <BeforeYouPlay />
      </article>

      <section aria-labelledby="related-heading" className="mt-16">
        <h2 id="related-heading" className="text-2xl font-bold">Related guides</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {getRelated(post).map((p) => (
            <li key={p.slug}>
              <PostCard post={p} level={3} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
