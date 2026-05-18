import Image from "next/image";
import { astronautUrl, brandLogoUrl } from "../home-content";

export default function HeroSection() {
  return (
    <>
    <section className="relative flex flex-col items-center justify-center text-center min-h-screen px-6 py-24 overflow-hidden">
      {/* Dark base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 55% at 50% 22%, rgba(241,201,50,0.12) 0%, transparent 52%), radial-gradient(ellipse 60% 45% at 12% 36%, rgba(0,242,197,0.1) 0%, transparent 58%), radial-gradient(ellipse 60% 45% at 88% 38%, rgba(191,3,251,0.09) 0%, transparent 58%), #050510",
        }}
      />

      {/* Neon gradient background accents (flashy but optimized) */}
      <div
        className="hero-neon-bg pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="hero-neon-layer hero-neon-layer-a" />
        <div className="hero-neon-layer hero-neon-layer-b" />
      </div>

      {/* Club lighting overlay (beams + subtle strobe) */}
      <div className="hero-club pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="club-strobe" />
      </div>

      {/* Soft static wash (replaces multiple animated side orbs for lighter paint) */}
      <div
        className="absolute w-[min(90vw,720px)] aspect-square pointer-events-none rounded-full left-1/2 top-[18%] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(circle, rgba(241,201,50,0.12) 0%, rgba(191,3,251,0.08) 35%, transparent 65%)",
          filter: "blur(48px)",
        }}
      />

      {/* Single centered vertical beam — static (no strobe / breathe) */}
      <div
        className="hero-beam absolute left-1/2 top-0 h-full w-[100px] md:w-[130px] pointer-events-none -translate-x-1/2"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,242,197,0.42) 0%, rgba(191,3,251,0.18) 38%, rgba(241,201,50,0.1) 58%, transparent 78%)",
          filter: "blur(22px)",
          opacity: 0.72,
          mixBlendMode: "screen",
          transformOrigin: "top center",
        }}
      />

      {/* Disco lights (mobile-first) */}
      <div className="hero-disco pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="disco-spot disco-spot-a" />
        <div className="disco-spot disco-spot-b" />
        <div className="disco-spot disco-spot-c" />
      </div>

      {/* Floating astronaut (decorative) */}
      <div
        className="hero-astronaut pointer-events-none absolute z-[5]"
        aria-hidden="true"
      >
        <Image
          src={astronautUrl}
          alt=""
          width={520}
          height={520}
          sizes="(max-width: 640px) 46vw, 320px"
          fetchPriority="low"
          className="h-auto w-[min(46vw,220px)] sm:w-[240px] md:w-[280px] select-none"
        />
      </div>

      {/* Hero content */}
      <div className="relative z-10 max-w-4xl flex flex-col items-center">
        {/* Brand lockup — width capped; height follows cropped asset */}
        <Image
          src={brandLogoUrl}
          alt="Neon Nights"
          width={800}
          height={200}
          priority
          fetchPriority="high"
          className="mx-auto mb-8 h-auto w-[min(64vw,200px)] max-w-full sm:w-[min(58vw,240px)] md:w-70"
          sizes="(max-width: 640px) 64vw, (max-width: 768px) 58vw, 280px"
        />

        {/* Open Tonight Badge */}
        <div
          className="inline-flex items-center gap-3 px-6 py-3 mb-10 border border-neon-gold/40 rounded-full"
          style={{
            background: "rgba(241,201,50,0.08)",
            boxShadow: "0 0 30px rgba(241,201,50,0.15)",
          }}
        >
          <span
            className="w-2 h-2 rounded-full bg-neon-gold"
            style={{
              boxShadow: "0 0 10px rgba(241,201,50,0.8)",
              animation: "pulse-dot 6s ease-in-out infinite",
            }}
          />
          <span className="text-[11px] tracking-[4px] text-neon-gold uppercase font-sans font-semibold">
            Open tonight • 8PM - 6AM
          </span>
        </div>

        {/* Headline */}
        <h1
          className="text-5xl flex flex-col md:flex-row md:text-7xl lg:text-[5.5rem] font-black leading-[1.1] tracking-tight mb-8"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          <span
            className="hero-flicker"
            style={{
              color: "#0df2c5",
              textShadow:
                "0 0 30px rgba(0,242,197,0.8), 0 0 60px rgba(0,242,197,0.4), 0 0 100px rgba(0,242,197,0.2)",
              animation: "neon-flicker-cyan 4.5s infinite",
            }}
          >
            Eat.
          </span>
          &nbsp;
          <span
            className="hero-flicker"
            style={{
              color: "#bf03fb",
              textShadow:
                "0 0 30px rgba(191,3,251,0.8), 0 0 60px rgba(191,3,251,0.5), 0 0 100px rgba(191,3,251,0.3)",
              animation: "neon-flicker-magenta 4.75s infinite 0.8s",
            }}
          >
            Sleep.
          </span>
          &nbsp;
          <span
            className="hero-flicker"
            style={{
              color: "#f1c932",
              textShadow:
                "0 0 30px rgba(241,201,50,0.9), 0 0 60px rgba(241,201,50,0.5), 0 0 100px rgba(241,201,50,0.3)",
              animation: "neon-flicker-gold 5s infinite 1.6s",
            }}
          >
            Rave.
          </span>
          &nbsp;
          <span
            className="hero-flicker"
            style={{
              color: "#ff5400",
              textShadow:
                "0 0 30px rgba(255,84,0,0.9), 0 0 60px rgba(255,84,0,0.5), 0 0 100px rgba(255,84,0,0.3)",
              animation: "neon-flicker-orange 5.25s infinite 2.4s",
            }}
          >
            Repeat.
          </span>
        </h1>

        {/* Subtitle */}
        {/* <p className="text-base md:text-lg leading-relaxed mb-12 max-w-xl mx-auto text-gray-300">
          Experience the ultimate nightlife destination at Poblacion, Makati.
          <span className="text-neon-cyan"> World-class DJs</span>,
          <span className="text-neon-gold"> premium cocktails</span>, and an
          electric atmosphere that
          <span className="text-neon-magenta"> ignites your soul</span>.
        </p> */}
      </div>

      {/* Scroll hint — low contrast; gradient text so it reads softer than the slogan */}
      <button
        type="button"
        onClick={() => {
          document
            .getElementById("make-your-move")
            ?.scrollIntoView({ behavior: "smooth" });
        }}
        className="mt-16 bottom-10 left-8 md:left-12 z-10 flex flex-col items-start gap-2 border-none bg-transparent opacity-[0.58] transition-opacity duration-500 hover:opacity-[0.88] focus-visible:opacity-100 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-neon-gold/40"
        aria-label="Scroll to next section"
      >
        <p
          className="whitespace-nowrap text-left text-[9px] font-sans font-medium uppercase tracking-[0.32em] text-muted/90 md:text-[10px] md:tracking-[0.36em]"
          style={{
            /* Left→right: barely softer start, full phrase stays readable (no transparent end) */
            backgroundImage:
              "linear-gradient(90deg, rgba(168,168,198,0.92) 0%, rgba(130,130,165,0.78) 45%, rgba(118,118,155,0.72) 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Scroll to explore
        </p>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          className="self-center text-muted/55"
          aria-hidden
        >
          <path
            d="M6 1V11M6 11L1 6M6 11L11 6"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </section>
    </>
  );
}
