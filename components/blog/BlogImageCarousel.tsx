"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

type BlogImageCarouselProps = {
  images: readonly string[];
  title: string;
  priority?: boolean;
};

export default function BlogImageCarousel({
  images,
  title,
  priority = false,
}: BlogImageCarouselProps) {
  const galleryImages = useMemo(
    () => images.filter((image) => image.trim().length > 0),
    [images],
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMultipleImages = galleryImages.length > 1;
  const boundedActiveIndex =
    galleryImages.length > 0 ? activeIndex % galleryImages.length : 0;
  const activeImage = galleryImages[boundedActiveIndex];

  useEffect(() => {
    if (!hasMultipleImages) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) =>
        currentIndex === galleryImages.length - 1 ? 0 : currentIndex + 1,
      );
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, [galleryImages.length, hasMultipleImages]);

  function showPrevious() {
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1,
    );
  }

  function showNext() {
    setActiveIndex((currentIndex) =>
      currentIndex === galleryImages.length - 1 ? 0 : currentIndex + 1,
    );
  }

  if (!activeImage) {
    return null;
  }

  return (
    <div className="grid min-w-0 w-full max-w-full overflow-hidden sm:grid-cols-[102px_minmax(0,1fr)]">
      {hasMultipleImages ? (
        <div className="relative order-2 min-w-0 max-w-full pb-4 sm:order-1 sm:max-h-115 sm:pb-0 sm:pr-4">
          <div
            className="blog-carousel-scrollbar flex min-w-0 max-w-full gap-2 overflow-x-auto p-4 sm:max-h-115 sm:flex-col sm:overflow-y-auto sm:overflow-x-hidden sm:p-2 "
            aria-label={`${title} image previews`}
          >
            {galleryImages.map((image, index) => {
              const isActive = index === boundedActiveIndex;

              return (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`relative h-20 w-20 shrink-0 overflow-hidden border bg-black/50 transition-all duration-300 sm:h-24 sm:w-full ${isActive
                    ? "border-neon-gold shadow-[0_0_18px_rgba(241,201,50,0.24)]"
                    : "border-white/10 opacity-70 hover:border-neon-cyan/70 hover:opacity-100"
                    }`}
                  aria-label={`Show ${title} image ${index + 1}`}
                  aria-current={isActive ? "true" : undefined}
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="88px"
                  />
                </button>
              );
            })}
          </div>


        </div>
      ) : null}

      <div className="relative order-1 aspect-[4/3] min-w-0 max-w-full overflow-hidden border border-neon-gold/25 bg-black/40 sm:order-2 sm:aspect-auto sm:min-h-80 md:min-h-115">
        <Image
          src={activeImage}
          alt={`${title} event photo ${boundedActiveIndex + 1}`}
          fill
          priority={priority}
          className="object-cover transition-opacity duration-300"
          sizes="(max-width: 640px) calc(100vw - 3rem), (max-width: 1024px) calc(100vw - 10rem), 44vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/5 to-transparent" />

        {hasMultipleImages ? (
          <>
            <div className="absolute bottom-5 right-5 flex gap-2">
              <button
                type="button"
                onClick={showPrevious}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/90 text-black transition hover:bg-neon-gold focus:outline-none focus:ring-2 focus:ring-neon-gold focus:ring-offset-2 focus:ring-offset-black"
                aria-label="Previous image"
              >
                <ChevronLeft aria-hidden="true" size={22} strokeWidth={2.4} />
              </button>
              <button
                type="button"
                onClick={showNext}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/90 text-black transition hover:bg-neon-gold focus:outline-none focus:ring-2 focus:ring-neon-gold focus:ring-offset-2 focus:ring-offset-black"
                aria-label="Next image"
              >
                <ChevronRight aria-hidden="true" size={22} strokeWidth={2.4} />
              </button>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
