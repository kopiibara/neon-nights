import Link from "next/link";
import { blogPosts } from "@/lib/blogPosts";
import BlogPostMedia from "@/components/blog/BlogPostMedia";

export default function BlogPreviewSection() {
  return (
    <>
    <section
      id="blog"
      className="px-6 md:px-10 py-24 border-b border-neon-gold/10 relative overflow-hidden bg-card/20"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 52% 60% at 0% 20%, rgba(13,242,197,0.06) 0%, transparent 54%), radial-gradient(ellipse 45% 50% at 100% 75%, rgba(241,201,50,0.06) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <div className="w-20 h-px bg-gradient-to-r from-neon-gold via-neon-cyan to-neon-magenta mb-6" />
            <p className="text-[11px] tracking-[5px] text-neon-gold uppercase mb-3 font-sans font-semibold">
              Blog
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-sans">
              Latest from the night
            </h2>
            <p className="text-muted text-sm md:text-lg leading-relaxed max-w-2xl">
              Short reads for planning the table, reading the room, and
              arriving ready for the kind of night Neon Nights is built for.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex self-start md:self-auto items-center gap-3 border border-neon-gold/40 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-neon-gold transition-all hover:scale-[1.02] hover:border-neon-gold hover:bg-neon-gold/10 hover:shadow-[0_0_26px_rgba(241,201,50,0.2)] font-sans"
          >
            View all posts
            <span aria-hidden="true">-&gt;</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {blogPosts.slice(0, 3).map((post) => (
            <div
              key={post.slug}
              className="group overflow-hidden border border-white/10 bg-black/35 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-neon-gold/55 hover:shadow-[0_0_30px_rgba(241,201,50,0.14)]"
            >
              <BlogPostMedia
                post={post}
                variant="card"
                sizes="(max-width: 768px) calc(100vw - 3rem), 33vw"
                containerClassName="relative aspect-[16/10] overflow-hidden"
                imageClassName="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <Link href={`/blog/${post.slug}`} className="block p-6">
                <div className="mb-3 flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-muted font-sans">
                  <span>{post.date}</span>
                </div>
                <h3 className="text-xl font-bold leading-tight text-white transition-colors group-hover:text-neon-gold font-sans">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {post.excerpt}
                </p>
                <span className="mt-5 inline-flex text-[10px] font-semibold uppercase tracking-[0.2em] text-neon-gold font-sans">
                  Read more -&gt;
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}
