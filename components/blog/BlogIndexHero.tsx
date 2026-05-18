import Link from "next/link";
import type { BlogPost } from "@/lib/blogPosts";
import BlogPostMedia from "./BlogPostMedia";

type BlogIndexHeroProps = {
  featuredPost?: BlogPost;
};

export default function BlogIndexHero({ featuredPost }: BlogIndexHeroProps) {
  return (
    <section className="relative overflow-hidden px-6 py-20 md:px-10 md:py-28">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 0%, rgba(241,201,50,0.13) 0%, transparent 55%), radial-gradient(ellipse 50% 45% at 0% 40%, rgba(13,242,197,0.09) 0%, transparent 55%), radial-gradient(ellipse 45% 45% at 100% 55%, rgba(191,3,251,0.09) 0%, transparent 55%), #050510",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-3 border border-neon-gold/30 bg-black/45 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-neon-gold backdrop-blur-sm transition-all hover:border-neon-gold hover:bg-neon-gold/10 hover:shadow-[0_0_24px_rgba(241,201,50,0.16)]"
        >
          <span aria-hidden="true">&lt;-</span>
          Home
        </Link>

        <div className="mb-12 max-w-3xl">
          <div className="mb-6 h-px w-20 bg-gradient-to-r from-neon-gold via-neon-cyan to-neon-magenta" />
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[5px] text-neon-gold">
            Neon Notes
          </p>
          <h1 className="text-4xl font-black leading-tight text-white md:text-6xl">
            Blog
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-muted md:text-lg">
            Quick reads for the table planners, dance-floor regulars, and
            first-timers looking for the best way into a Neon Nights weekend.
          </p>
        </div>

        {featuredPost ? (
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="group grid overflow-hidden border border-neon-gold/25 bg-black/40 backdrop-blur-sm transition-all duration-300 hover:border-neon-gold/50 hover:shadow-[0_0_34px_rgba(241,201,50,0.14)] md:grid-cols-[1.08fr_0.92fr]"
          >
            <BlogPostMedia
              post={featuredPost}
              variant="hero"
              priority
              sizes="(max-width: 768px) calc(100vw - 4rem), 55vw"
              containerClassName="relative min-h-[320px] md:min-h-[460px]"
              imageClassName="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="flex flex-col justify-center p-7 md:p-10">
              <div className="mb-5 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                <span className="border border-neon-gold/35 bg-neon-gold/10 px-3 py-1 text-neon-gold">
                  Featured
                </span>
                <span>{featuredPost.date}</span>
              </div>
              <h2 className="text-3xl font-black leading-tight text-white transition-colors group-hover:text-neon-gold md:text-5xl">
                {featuredPost.title}
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-card-foreground md:text-base">
                {featuredPost.excerpt}
              </p>
              <span className="mt-7 inline-flex text-[11px] font-semibold uppercase tracking-[0.2em] text-neon-gold">
                Read full post -&gt;
              </span>
            </div>
          </Link>
        ) : null}
      </div>
    </section>
  );
}
