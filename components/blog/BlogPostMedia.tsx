import Image from "next/image";
import type { BlogPost } from "@/lib/blogPosts";
import { getBlogPostImages } from "@/lib/blogPosts";

type BlogPostMediaProps = {
  post: BlogPost;
  variant?: "card" | "hero";
  sizes: string;
  containerClassName?: string;
  imageClassName?: string;
  priority?: boolean;
};

export default function BlogPostMedia({
  post,
  variant = "card",
  sizes,
  containerClassName = "relative overflow-hidden",
  imageClassName = "object-cover",
  priority = false,
}: BlogPostMediaProps) {
  const images = getBlogPostImages(post);
  const coverImage = images[0];
  const hasGallery = images.length > 1;
  const badgeClassName =
    variant === "hero"
      ? "absolute right-3 top-3 border border-white/10 bg-black/65 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm"
      : "absolute right-3 top-3 border border-white/10 bg-black/65 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm";

  return (
    <div className={containerClassName}>
      <Image
        src={coverImage}
        alt=""
        fill
        priority={priority}
        className={imageClassName}
        sizes={sizes}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

      {hasGallery ? (
        <div className={badgeClassName}>{images.length} photos</div>
      ) : null}
    </div>
  );
}
