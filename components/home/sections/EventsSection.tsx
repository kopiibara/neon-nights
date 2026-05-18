import Image from "next/image";

export default function EventsSection() {
  return (
    <>
    <section
      id="events"
      className="px-6 md:px-10 py-24 border-b border-neon-gold/10 relative overflow-hidden"
    >
      {/* Subtle background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 100% 50%, rgba(241,201,50,0.04) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10">
        <div className="w-20 h-px bg-gradient-to-r from-neon-gold via-neon-orange to-neon-magenta mb-6" />
        <p className="text-[11px] tracking-[5px] text-neon-gold uppercase mb-3 font-sans font-semibold">
          What&apos;s on
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-sans">
          Events
        </h2>
        <p className="text-muted text-sm md:text-lg leading-relaxed max-w-xl mb-14">
          Our events sell out fast. Get on the list early and secure your spot
          for the hottest nights in Poblacion.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <a
            href="https://www.facebook.com/share/p/18jYhUdW4J/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Aloha Nights Facebook post in a new tab"
            className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-magenta/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background group"
          >
            <div
              className="relative w-full overflow-hidden border border-neon-magenta/30 group-hover:border-neon-magenta/70 transition-all"
              style={{ aspectRatio: "3 / 4" }}
            >
              {/* Poster */}
              <Image
                src="https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-aloha-nights-poster.jpg"
                alt="Aloha Nights Poster"
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) calc(100vw - 3rem), 33vw"
                loading="lazy"
                fetchPriority="low"
              />
              {/* Overlay — always on on mobile (no hover), hover-only on desktop */}
              <div
                className="absolute inset-0 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "rgba(5,5,20,0.60)" }}
              />
              {/* Event info — always visible on mobile, hover-only on desktop */}
              <div className="absolute inset-0 z-10 flex flex-col justify-end p-5 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-[10px] tracking-[3px] text-neon-gold uppercase mb-1 font-sans font-medium">
                  Fri, Mar 13
                </p>
                <h4 className="text-lg font-black text-white font-sans leading-tight">
                  Aloha Nights
                </h4>
                <p className="text-[11px] text-white/60 font-sans mt-0.5">
                  Doors 8PM
                </p>
                <span className="mt-2 self-start text-[9px] tracking-widest px-3 py-1 uppercase border font-sans font-medium bg-neon-magenta/15 text-neon-magenta border-neon-magenta/40">
                  Resident DJ
                </span>
              </div>
            </div>
          </a>
          <a
            href="https://www.facebook.com/share/p/1NVoMvCMbR/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open NeonChella Facebook post in a new tab"
            className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-magenta/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background group"
          >
            <div
              className="relative w-full overflow-hidden border border-neon-magenta/30 group-hover:border-neon-magenta/70 transition-all"
              style={{ aspectRatio: "3 / 4" }}
            >
              {/* Poster */}
              <Image
                src="https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/neonchella-poster-2.jpg"
                alt="NeonChella Poster"
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) calc(100vw - 3rem), 33vw"
                loading="lazy"
                fetchPriority="low"
              />
              {/* Overlay — always on on mobile (no hover), hover-only on desktop */}
              <div
                className="absolute inset-0 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "rgba(5,5,20,0.60)" }}
              />
              {/* Event info — always visible on mobile, hover-only on desktop */}
              <div className="absolute inset-0 z-10 flex flex-col justify-end p-5 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-[10px] tracking-[3px] text-neon-gold uppercase mb-1 font-sans font-medium">
                  Fri, Apr 17
                </p>
                <h4 className="text-lg font-black text-white font-sans leading-tight">
                  NeonChella
                </h4>
                <p className="text-[11px] text-white/60 font-sans mt-0.5">
                  Doors 8PM
                </p>
                <span className="mt-2 self-start text-[9px] tracking-widest px-3 py-1 uppercase border font-sans font-medium bg-neon-magenta/15 text-neon-magenta border-neon-magenta/40">
                  Guest DJ
                </span>
              </div>
            </div>
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Neon Loco Facebook post in a new tab"
            className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-magenta/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background group"
          >
            <div
              className="relative w-full overflow-hidden border border-neon-magenta/30 group-hover:border-neon-magenta/70 transition-all"
              style={{ aspectRatio: "3 / 4" }}
            >
              {/* Poster */}
              <Image
                src="https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/neon_loco.jpg"
                alt="Neon Loco Poster"
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) calc(100vw - 3rem), 33vw"
                loading="lazy"
                fetchPriority="low"
              />
              {/* Overlay — always on on mobile (no hover), hover-only on desktop */}
              <div
                className="absolute inset-0 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "rgba(5,5,20,0.60)" }}
              />
              {/* Event info — always visible on mobile, hover-only on desktop */}
              <div className="absolute inset-0 z-10 flex flex-col justify-end p-5 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-[10px] tracking-[3px] text-neon-gold uppercase mb-1 font-sans font-medium">
                  Tue, May 12
                </p>
                <h4 className="text-lg font-black text-white font-sans leading-tight">
                  Neon Loco
                </h4>
                <p className="text-[11px] text-white/60 font-sans mt-0.5">
                  Doors 8PM
                </p>
                <span className="mt-2 self-start text-[9px] tracking-widest px-3 py-1 uppercase border font-sans font-medium bg-neon-magenta/15 text-neon-magenta border-neon-magenta/40">
                  Guest DJ
                </span>
              </div>
            </div>
          </a>
        </div>
        {/* View all events link */}
        <div className="mt-10 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-3 text-[12px] tracking-widest uppercase text-neon-gold hover:text-neon-orange transition-colors font-sans font-medium"
          >
            <span>View full calendar</span>
            <span className="text-lg">→</span>
          </a>
        </div>
      </div>
    </section>
    </>
  );
}
