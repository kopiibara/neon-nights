import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/blogPosts";
import { getBlogPostImage } from "@/lib/blogPosts";

type MorePostsSectionProps = {
  posts: BlogPost[];
};

export default function MorePostsSection({ posts }: MorePostsSectionProps) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-neon-gold/10 bg-card/25 px-6 py-20 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[5px] text-neon-cyan">
              More reads
            </p>
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Plan the night better
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Reservation tips, event notes, and practical details from inside the
            venue.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group grid overflow-hidden border border-white/10 bg-black/35 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-neon-gold/45 hover:shadow-[0_0_28px_rgba(241,201,50,0.13)] sm:grid-cols-[0.9fr_1.1fr]"
            >
              <div className="relative min-h-[230px] sm:min-h-full">
                <Image
                  src={getBlogPostImage(post)}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) calc(100vw - 3rem), 28vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold leading-tight text-white transition-colors group-hover:text-neon-gold">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {post.excerpt}
                </p>
                <div className="mt-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-muted">
                  <span>{post.date}</span>
                </div>
                <span className="mt-5 inline-flex text-[10px] font-semibold uppercase tracking-[0.2em] text-neon-gold">
                  Read more -&gt;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
