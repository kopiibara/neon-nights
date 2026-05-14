"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";

interface GalleryImage {
  src: string;
  alt: string;
}

interface GalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: GalleryImage[];
}

export default function GalleryModal({
  isOpen,
  onClose,
  images,
}: GalleryModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Photo Gallery"
    >
      {/* Backdrop */}
      <div
        className="gallery-modal-backdrop absolute inset-0 bg-black/90 backdrop-blur-sm motion-reduce:backdrop-blur-none"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full h-full max-w-7xl mx-auto flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 md:px-8 md:py-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-px bg-gradient-to-r from-neon-cyan to-neon-magenta" />
            <h2 className="text-lg md:text-2xl font-bold text-white font-sans">
              Inside Neon Nights
            </h2>
          </div>
          <button
            onClick={onClose}
            className="group flex items-center justify-center w-10 h-10 md:w-12 md:h-12 border border-neon-gold/30 hover:border-neon-gold/60 bg-black/40 hover:bg-black/60 transition-all"
            aria-label="Close gallery"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              className="text-neon-gold/70 group-hover:text-neon-gold transition-colors"
            >
              <path
                d="M18 6L6 18M6 6L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Gallery Content - Scrollable */}
        <div className="flex-1 overflow-y-auto px-4 pb-8 md:px-8 md:pb-12">
          {images.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="relative group aspect-[4/3] overflow-hidden border border-neon-gold/20 hover:border-neon-gold/50 transition-all cursor-pointer"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-8 h-px bg-neon-gold/30 group-hover:bg-neon-gold transition-colors" />
                  <div className="absolute top-0 left-0 h-8 w-px bg-neon-gold/30 group-hover:bg-neon-gold transition-colors" />
                  <div className="absolute bottom-0 right-0 w-8 h-px bg-neon-gold/30 group-hover:bg-neon-gold transition-colors" />
                  <div className="absolute bottom-0 right-0 h-8 w-px bg-neon-gold/30 group-hover:bg-neon-gold transition-colors" />
                </div>
              ))}

              {/* View More on Facebook - Final Frame */}
              <a
                href="https://www.facebook.com/neonnightsbarclub/photos"
                target="_blank"
                rel="noopener noreferrer"
                className="relative group aspect-[4/3] overflow-hidden border border-neon-magenta/30 hover:border-neon-magenta transition-all cursor-pointer flex flex-col items-center justify-center text-center p-6"
                style={{
                  background: "radial-gradient(ellipse at center, rgba(255,0,230,0.08) 0%, rgba(0,0,0,0.6) 70%)",
                }}
              >
                {/* Animated glow background */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: "radial-gradient(ellipse at center, rgba(255,0,230,0.15) 0%, transparent 60%)",
                  }}
                />
                
                {/* Camera/Gallery Icon */}
                <div className="relative z-10 mb-4 w-16 h-16 flex items-center justify-center border border-neon-magenta/30 group-hover:border-neon-magenta/60 rounded-full transition-all group-hover:scale-110">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-neon-magenta/70 group-hover:text-neon-magenta transition-colors"
                  >
                    <path
                      d="M23 19C23 19.5304 22.7893 20.0391 22.4142 20.4142C22.0391 20.7893 21.5304 21 21 21H3C2.46957 21 1.96086 20.7893 1.58579 20.4142C1.21071 20.0391 1 19.5304 1 19V8C1 7.46957 1.21071 6.96086 1.58579 6.58579C1.96086 6.21071 2.46957 6 3 6H7L9 3H15L17 6H21C21.5304 6 22.0391 6.21071 22.4142 6.58579C22.7893 6.96086 23 7.46957 23 8V19Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="12"
                      cy="13"
                      r="4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>

                {/* Text */}
                <h4 className="relative z-10 text-white font-semibold text-base md:text-lg mb-2 font-sans group-hover:text-neon-magenta transition-colors">
                  Want More Captures?
                </h4>
                <p className="relative z-10 text-muted text-xs md:text-sm mb-4 max-w-[200px]">
                  See all the nightlife magic on our Facebook
                </p>

                {/* CTA Button Style */}
                <div className="relative z-10 flex items-center gap-2 text-neon-cyan text-xs md:text-sm font-semibold tracking-wider uppercase group-hover:gap-3 transition-all">
                  <span>View Gallery</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="group-hover:translate-x-1 transition-transform"
                  >
                    <path
                      d="M5 12H19M19 12L12 5M19 12L12 19"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-8 h-px bg-neon-magenta/30 group-hover:bg-neon-magenta transition-colors" />
                <div className="absolute top-0 left-0 h-8 w-px bg-neon-magenta/30 group-hover:bg-neon-magenta transition-colors" />
                <div className="absolute bottom-0 right-0 w-8 h-px bg-neon-magenta/30 group-hover:bg-neon-magenta transition-colors" />
                <div className="absolute bottom-0 right-0 h-8 w-px bg-neon-magenta/30 group-hover:bg-neon-magenta transition-colors" />
              </a>
            </div>
          ) : (
            /* Empty State */
            <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
              <div
                className="w-24 h-24 mb-6 flex items-center justify-center border border-neon-gold/20 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(241,201,50,0.08) 0%, transparent 70%)",
                }}
              >
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-neon-gold/50"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="8.5"
                    cy="8.5"
                    r="1.5"
                    fill="currentColor"
                  />
                  <path
                    d="M21 15L16 10L5 21"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 font-sans">
                Gallery Coming Soon
              </h3>
              <p className="text-muted text-sm max-w-md">
                We&apos;re putting together the best shots from our wildest
                nights. Check back soon for a glimpse of the energy.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
