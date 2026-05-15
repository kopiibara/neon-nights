import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPost, getBlogPostImage } from "@/lib/blogPosts";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function renderRichText(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    const isBold = part.startsWith("**") && part.endsWith("**");

    if (!isBold) {
      return part;
    }

    return (
      <strong key={`${part}-${index}`} className="font-bold text-white">
        {part.slice(2, -2)}
      </strong>
    );
  });
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: "Blog Post | Neon Nights",
    };
  }

  return {
    title: `${post.title} | Neon Nights`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [getBlogPostImage(post)],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts.filter((item) => item.slug !== post.slug);

  return (
    <main className="min-h-screen bg-background text-foreground font-[var(--font-poppins),sans-serif]">
      <article>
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
              className="fixed left-6 md:left-8 lg:left-8 xl:left-94 top-6 z-50 inline-flex items-center gap-3 border border-neon-gold/30 bg-black/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-neon-gold shadow-[0_0_20px_rgba(0,0,0,0.35)] backdrop-blur-sm transition-all hover:border-neon-gold hover:bg-neon-gold/10 hover:shadow-[0_0_24px_rgba(241,201,50,0.16)]"
            >
              <span aria-hidden="true">&lt;-</span>
              All posts
            </Link>

            <div className="grid gap-10 pt-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <div className="mb-6 h-px w-20 bg-gradient-to-r from-neon-gold via-neon-cyan to-neon-magenta" />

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

              <div className="relative min-h-[320px] overflow-hidden border border-neon-gold/25 bg-black/40 md:min-h-[460px]">
                <Image
                  src={getBlogPostImage(post)}
                  alt=""
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) calc(100vw - 4rem), 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-neon-gold/10 bg-card/25 px-6 py-16 md:px-10 md:py-20">
          <div
            className={`mx-auto grid max-w-6xl gap-10 lg:items-start ${relatedPosts.length > 0
              ? "lg:grid-cols-[minmax(0,760px)_260px] lg:justify-between"
              : "lg:grid-cols-1"
              }`}
          >
            <div className="max-w-[76ch]">
              <p className="text-md leading-relaxed text-card-foreground md:text-xl">
                {renderRichText(post.intro)}
              </p>

              <div className="mt-8 space-y-8 md:space-y-10">
                {post.sections.map((section) => (
                  <section key={section.heading}>
                    <h2 className="text-lg font-bold leading-tight text-white md:text-xl">
                      {section.heading}
                    </h2>
                    <div className="mt-4 space-y-4 font-[var(--font-open-sans),sans-serif] text-base leading-8 text-muted md:text-lg md:leading-9">
                      {section.body.map((paragraph) => (
                        <p key={paragraph}>{renderRichText(paragraph)}</p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>

            {relatedPosts.length > 0 ? (
              <aside className="border border-white/10 bg-black/35 p-6 backdrop-blur-sm lg:sticky lg:top-8">
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-neon-gold">
                  Keep reading
                </p>
                <div className="space-y-5">
                  {relatedPosts.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/blog/${item.slug}`}
                      className="group block border-t border-white/10 pt-5 first:border-t-0 first:pt-0"
                    >
                      <span className="text-sm font-semibold leading-snug text-white transition-colors group-hover:text-neon-gold">
                        {item.title}
                      </span>

                    </Link>
                  ))}
                </div>
              </aside>
            ) : null}
          </div>
        </section>
      </article>
    </main>
  );
}
