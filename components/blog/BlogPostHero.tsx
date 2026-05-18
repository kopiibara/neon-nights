import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/blogPosts";
import { getBlogPostImage } from "@/lib/blogPosts";

type BlogPostHeroProps = {
  post: BlogPost;
};

export default function BlogPostHero({ post }: BlogPostHeroProps) {
  return (
    <section className="relative overflow-hidden px-6 py-16 md:px-10 md:py-20">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 0%, rgba(241,201,50,0.13) 0%, transparent 55%), radial-gradient(ellipse 50% 45% at 0% 40%, rgba(13,242,197,0.09) 0%, transparent 55%), radial-gradient(ellipse 45% 45% at 100% 55%, rgba(191,3,251,0.09) 0%, transparent 55%), #050510",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Link
          href="/blog"
          className="fixed left-6 top-6 z-50 inline-flex items-center gap-3 border border-neon-gold/30 bg-black/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-neon-gold shadow-[0_0_20px_rgba(0,0,0,0.35)] backdrop-blur-sm transition-all hover:border-neon-gold hover:bg-neon-gold/10 hover:shadow-[0_0_24px_rgba(241,201,50,0.16)]"
        >
          <span aria-hidden="true">&lt;-</span>
          All posts
        </Link>

        <div className="grid gap-10 pt-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <div className="mb-6 h-px w-20 bg-linear-to-r from-neon-gold via-neon-cyan to-neon-magenta" />

            <h1 className="text-4xl font-black leading-tight text-white md:text-6xl">
              {post.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-card-foreground md:text-lg">
              {post.excerpt}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
              <span>{post.date}</span>
            </div>
          </div>

          <div className="relative min-h-80 overflow-hidden border border-neon-gold/25 bg-black/40 md:min-h-115">
            <Image
              src={getBlogPostImage(post)}
              alt=""
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) calc(100vw - 4rem), 50vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/5 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
