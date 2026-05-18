import Link from "next/link";
import type { BlogPost } from "@/lib/blogPosts";
import { renderRichText } from "./RichText";

type BlogPostContentProps = {
  post: BlogPost;
  relatedPosts: BlogPost[];
};

export default function BlogPostContent({
  post,
  relatedPosts,
}: BlogPostContentProps) {
  return (
    <section className="border-y border-neon-gold/10 bg-card/25 px-6 py-16 md:px-10 md:py-20">
      <div
        className={`mx-auto grid max-w-6xl gap-10 lg:items-start ${
          relatedPosts.length > 0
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
              <section key={section.heading ?? section.body.join("-")}>
                {section.heading ? (
                  <h2 className="text-lg font-bold leading-tight text-white md:text-xl">
                    {section.heading}
                  </h2>
                ) : null}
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
  );
}
