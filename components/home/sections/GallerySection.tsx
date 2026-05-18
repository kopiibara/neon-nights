"use client";

import Image from "next/image";

type Props = { onOpenGallery: () => void; };

export default function GallerySection({ onOpenGallery }: Props) {
  const setIsGalleryOpen = (isOpen: boolean) => { if (isOpen) onOpenGallery(); };

  return (
    <>
    <section
      id="gallery"
      className="px-6 md:px-10 py-24 border-b border-neon-gold/10 relative overflow-hidden"
    >
      {/* Subtle background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 100%, rgba(56,19,243,0.05) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10">
        <div className="w-20 h-px bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-magenta mb-6" />
        <p className="text-[11px] tracking-[5px] text-neon-cyan uppercase mb-3 font-sans font-semibold">
          Gallery
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-sans">
          Inside Neon Nights
        </h2>
        <p className="text-muted text-sm md:text-lg leading-relaxed max-w-xl mb-10">
          The lights. The crowd. The energy. Get a taste of what awaits you.
        </p>
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          style={{ minHeight: "400px" }}
        >
          {/* Bar Lounge */}
          <div className="relative border border-neon-gold/20 hover:border-neon-gold/50 flex items-end justify-start p-8 transition-all group cursor-pointer overflow-hidden min-h-[320px] md:min-h-full">
            <Image
              src="https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/bar-lounge.jpeg"
              alt="Bar Lounge"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) calc(100vw - 3rem), 33vw"
              loading="lazy"
              fetchPriority="low"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-neon-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute top-0 left-0 w-12 h-px bg-neon-gold/40 group-hover:bg-neon-gold transition-colors" />
            <div className="absolute top-0 left-0 h-12 w-px bg-neon-gold/40 group-hover:bg-neon-gold transition-colors" />
            <div className="absolute bottom-0 right-0 w-12 h-px bg-neon-gold/40 group-hover:bg-neon-gold transition-colors" />
            <div className="absolute bottom-0 right-0 h-12 w-px bg-neon-gold/40 group-hover:bg-neon-gold transition-colors" />
            <span className="relative z-10 text-[13px] tracking-[3px] text-neon-gold/70 group-hover:text-neon-gold uppercase font-sans font-semibold transition-colors">
              Bar Lounge
            </span>
          </div>

          {/* Dance Floor */}
          <div className="relative border border-neon-magenta/20 hover:border-neon-magenta/50 flex items-end justify-start p-8 transition-all group cursor-pointer overflow-hidden min-h-[320px] md:min-h-full">
            <Image
              src="https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/dance-floor-2.jpg"
              alt="Dance Floor"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) calc(100vw - 3rem), 33vw"
              loading="lazy"
              fetchPriority="low"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-neon-magenta/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute top-0 left-0 w-12 h-px bg-neon-magenta/40 group-hover:bg-neon-magenta transition-colors" />
            <div className="absolute top-0 left-0 h-12 w-px bg-neon-magenta/40 group-hover:bg-neon-magenta transition-colors" />
            <div className="absolute bottom-0 right-0 w-12 h-px bg-neon-magenta/40 group-hover:bg-neon-magenta transition-colors" />
            <div className="absolute bottom-0 right-0 h-12 w-px bg-neon-magenta/40 group-hover:bg-neon-magenta transition-colors" />
            <span className="relative z-10 text-[13px] tracking-[3px] text-neon-magenta/70 group-hover:text-neon-magenta uppercase font-sans font-semibold transition-colors">
              Dance Floor
            </span>
          </div>

          {/* Beer Pong */}
          <div className="relative border border-neon-cyan/20 hover:border-neon-cyan/50 flex items-end justify-start p-8 transition-all group cursor-pointer overflow-hidden min-h-[320px] md:min-h-full">
            <Image
              src="https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/beer-pong.jpg"
              alt="Beer Pong"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) calc(100vw - 3rem), 33vw"
              loading="lazy"
              fetchPriority="low"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-neon-cyan/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute top-0 left-0 w-12 h-px bg-neon-cyan/40 group-hover:bg-neon-cyan transition-colors" />
            <div className="absolute top-0 left-0 h-12 w-px bg-neon-cyan/40 group-hover:bg-neon-cyan transition-colors" />
            <div className="absolute bottom-0 right-0 w-12 h-px bg-neon-cyan/40 group-hover:bg-neon-cyan transition-colors" />
            <div className="absolute bottom-0 right-0 h-12 w-px bg-neon-cyan/40 group-hover:bg-neon-cyan transition-colors" />
            <span className="relative z-10 text-[13px] tracking-[3px] text-neon-cyan/70 group-hover:text-neon-cyan uppercase font-sans font-semibold transition-colors">
              Beer Pong
            </span>
          </div>
        </div>

        {/* View Full Gallery Button */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setIsGalleryOpen(true)}
            className="group relative inline-flex items-center gap-3 px-8 py-4 border border-neon-gold/40 hover:border-neon-gold/80 bg-transparent transition-all duration-300 overflow-hidden"
            style={{
              boxShadow: "0 0 20px rgba(241,201,50,0.1)",
            }}
          >
            <span className="relative z-10 text-[12px] tracking-[3px] uppercase font-sans font-semibold text-neon-gold/80 group-hover:text-neon-gold transition-colors">
              View Full Gallery
            </span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              className="relative z-10 text-neon-gold/60 group-hover:text-neon-gold group-hover:translate-x-1 transition-all"
            >
              <path
                d="M5 12H19M19 12L12 5M19 12L12 19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {/* Hover background fill */}
            <div className="absolute inset-0 bg-neon-gold/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-6 h-px bg-neon-gold/40 group-hover:bg-neon-gold transition-colors" />
            <div className="absolute top-0 left-0 h-6 w-px bg-neon-gold/40 group-hover:bg-neon-gold transition-colors" />
            <div className="absolute bottom-0 right-0 w-6 h-px bg-neon-gold/40 group-hover:bg-neon-gold transition-colors" />
            <div className="absolute bottom-0 right-0 h-6 w-px bg-neon-gold/40 group-hover:bg-neon-gold transition-colors" />
          </button>
        </div>
      </div>
    </section>
    </>
  );
}
