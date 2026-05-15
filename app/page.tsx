"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { blogPosts, getBlogPostImage } from "@/lib/blogPosts";

const GalleryModal = dynamic(() => import("@/components/GalleryModal"), {
  ssr: false,
  loading: () => null,
});

const brandLogoUrl =
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/N%20logo.png";

const floorPlanReservationUrl =
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/Neon%20Nights%20Floor%20Plan%202026.jpg";

const reservationFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLScd-sjnQ_GSXYnC3D_EnzpVWGIhAx7NXzVls8_P3CY1UosLAg/viewform";
const whatsappUrl = "https://wa.me/639566186896";
const astronautUrl =
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/astronaut.png";

const experienceVideoUrl =
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-video.mp4";

/** Tiny SVG poster so the video slot has dimensions before the MP4 loads (no extra network). */
const experienceVideoPosterUrl =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><defs><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#050510"/><stop offset="1" stop-color="#120828"/></linearGradient></defs><rect width="1920" height="1080" fill="url(%23p)"/><text x="50%" y="52%" text-anchor="middle" fill="rgba(241,201,50,0.35)" font-family="system-ui,sans-serif" font-size="42" font-weight="700">NEON NIGHTS</text></svg>',
  );

const googleMapsDirectionsUrl = "https://maps.app.goo.gl/qbPydKtMWJoRpadeA";
const googleMapsEmbedUrl =
  "https://www.google.com/maps?q=5021%20P.%20Burgos%20St.%2C%20Poblacion%2C%20Makati&z=16&output=embed";

const MUSIC_SOURCE_URLS = [
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/Drake%20feat.%20Kyla%20%26%20Wizkid%20-%20One%20Dance%20%28JM%20Remix%29%20%28TikTok%20Version%29.mp3",
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/Titi%20Me%20Pregunto%20-%20Bad%20Bunny%20%28Intro%20Edit%29%20-%20DJ%20Javier%20Rios.mp3",
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/We%20Found%20Love%20x%20I%20Gotta%20Feeling%20%28Mashup%29.mp3",
] as const;

function shuffleInPlace<T>(items: T[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

type CountUpProps = {
  to: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
};

function CountUp({ to, duration = 1800, prefix = "", suffix = "" }: CountUpProps) {
  const [value, setValue] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (hasStarted) return;
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      const rafId = requestAnimationFrame(() => setHasStarted(true));
      return () => cancelAnimationFrame(rafId);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasStarted(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const rafId = requestAnimationFrame(() => setValue(to));
      return () => cancelAnimationFrame(rafId);
    }
    const start = performance.now();
    let rafId = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // easeOutQuart for a snappy-then-settle feel
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(Math.round(to * eased));
      if (t < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasStarted, to, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export default function Home() {
  const musicTracks = useMemo(() => {
    const urls = [...MUSIC_SOURCE_URLS];
    shuffleInPlace(urls);
    return urls;
  }, []);

  const [musicOn, setMusicOn] = useState(false);
  const [needsAudioGesture, setNeedsAudioGesture] = useState(false);
  const musicOnRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const trackIndexRef = useRef(0);
  const musicPlayDelayRef = useRef<number | null>(null);
  const experienceVideoRef = useRef<HTMLElement | null>(null);
  const experienceVideoElementRef = useRef<HTMLVideoElement | null>(null);
  const [experienceVideoActive, setExperienceVideoActive] = useState(false);
  const mapsSectionRef = useRef<HTMLElement | null>(null);
  const [mapsEmbedReady, setMapsEmbedReady] = useState(false);

  const menuImages = useMemo(() => {
    const base =
      "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-menu";
    // Menu #4 does not exist (skip `nn-menu-4.jpg`)
    return [
      `${base}.jpg`,
      `${base}-2.jpg`,
      `${base}-3.jpg`,
      `${base}-5.jpg`,
      `${base}-6.jpg`,
      `${base}-7.jpg`,
      `${base}-8.jpg`,
      `${base}-9.jpg`,
      `${base}-10.jpg`,
      `${base}-11.jpg`,
    ];
  }, []);

  const [menuIndex, setMenuIndex] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Gallery images
  const galleryImages = useMemo(() => {
    return [
      { src: "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-gallery/nn-gallery%20%281%29.jpg", alt: "Neon Nights Gallery 1" },
      { src: "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-gallery/nn-gallery%20%282%29.jpg", alt: "Neon Nights Gallery 2" },
      { src: "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-gallery/nn-gallery%20%283%29.jpg", alt: "Neon Nights Gallery 3" },
      { src: "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-gallery/nn-gallery%20%284%29.jpg", alt: "Neon Nights Gallery 4" },
      { src: "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-gallery/nn-gallery%20%285%29.jpg", alt: "Neon Nights Gallery 5" },
      { src: "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-gallery/nn-gallery%20%286%29.jpg", alt: "Neon Nights Gallery 6" },
      { src: "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-gallery/nn-gallery%20%287%29.jpg", alt: "Neon Nights Gallery 7" },
      { src: "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-gallery/nn-gallery%20%288%29.jpg", alt: "Neon Nights Gallery 8" },
      { src: "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-gallery/nn-gallery%20%289%29.jpg", alt: "Neon Nights Gallery 9" },
      { src: "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-gallery/nn-gallery%20%2810%29.jpg", alt: "Neon Nights Gallery 10" },
      { src: "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-gallery/nn-gallery%20%2811%29.jpg", alt: "Neon Nights Gallery 11" },
      { src: "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-gallery/nn-gallery%20%2812%29.jpg", alt: "Neon Nights Gallery 12" },
      { src: "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-gallery/nn-gallery%20%2813%29.jpg", alt: "Neon Nights Gallery 13" },
      { src: "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-gallery/nn-gallery%20%2814%29.jpg", alt: "Neon Nights Gallery 14" },
      { src: "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-gallery/nn-gallery%20%2815%29.jpg", alt: "Neon Nights Gallery 15" },
      { src: "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-gallery/nn-gallery%20%2816%29.jpg", alt: "Neon Nights Gallery 16" },
      { src: "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-gallery/nn-gallery%20%2817%29.jpg", alt: "Neon Nights Gallery 17" },
    ];
  }, []);

  useEffect(() => {
    musicOnRef.current = musicOn;
  }, [musicOn]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const audio = new Audio();
    audio.volume = 0.3;
    audio.preload = "none";

    trackIndexRef.current = 0;

    const onEnded = () => {
      if (!musicOnRef.current) return;
      const nextIndex =
        (trackIndexRef.current + 1) % Math.max(1, musicTracks.length);
      trackIndexRef.current = nextIndex;
      audio.src = musicTracks[nextIndex] ?? "";
      void audio.play().catch(() => {
        setMusicOn(false);
      });
    };

    audio.addEventListener("ended", onEnded);
    audioRef.current = audio;

    return () => {
      audio.removeEventListener("ended", onEnded);
      audio.pause();
      audioRef.current = null;
    };
  }, [musicTracks]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!musicOn) {
      if (musicPlayDelayRef.current) {
        clearTimeout(musicPlayDelayRef.current);
        musicPlayDelayRef.current = null;
      }
      audio.pause();
      try {
        audio.removeAttribute("src");
      } catch {
        /* ignore */
      }
      try {
        window.localStorage.setItem("nn_music_enabled", "0");
      } catch { }
      return;
    }

    try {
      window.localStorage.setItem("nn_music_enabled", "1");
    } catch { }

    const attemptPlay = () => {
      if (!audio.src) {
        audio.src = musicTracks[trackIndexRef.current] ?? "";
      }

      return audio.play().then(
        () => {
          setNeedsAudioGesture(false);
        },
        () => {
          setNeedsAudioGesture(true);
        },
      );
    };

    if (musicPlayDelayRef.current) {
      clearTimeout(musicPlayDelayRef.current);
      musicPlayDelayRef.current = null;
    }

    // Try immediately (may be blocked by autoplay policies).
    void attemptPlay();

    // If blocked, retry on the first user gesture.
    const unlock = () => {
      void attemptPlay();
    };
    window.addEventListener("pointerdown", unlock, { once: true, passive: true });
    window.addEventListener("keydown", unlock, { once: true });
    window.addEventListener("touchstart", unlock, { once: true, passive: true });

    return () => {
      if (musicPlayDelayRef.current) {
        clearTimeout(musicPlayDelayRef.current);
        musicPlayDelayRef.current = null;
      }
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
    };
  }, [musicOn, musicTracks]);

  useEffect(() => {
    const node = experienceVideoRef.current;
    if (!node || experienceVideoActive) return;

    if (typeof IntersectionObserver === "undefined") {
      const rafId = requestAnimationFrame(() =>
        setExperienceVideoActive(true),
      );
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setExperienceVideoActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "180px 0px", threshold: 0.08 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [experienceVideoActive]);

  useEffect(() => {
    const node = mapsSectionRef.current;
    if (!node || mapsEmbedReady) return;
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMapsEmbedReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.01 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [mapsEmbedReady]);

  useEffect(() => {
    if (!experienceVideoActive) return;

    const video = experienceVideoElementRef.current;
    if (!video) return;

    video.load();
    void video.play().catch(() => { });
  }, [experienceVideoActive]);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash.length < 2) return;

    const el = document.getElementById(hash.slice(1));
    if (!el) return;

    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: "smooth" });
    });
  }, []);

  const nextMenu = () =>
    setMenuIndex((i) => (i + 1) % Math.max(1, menuImages.length));
  const prevMenu = () =>
    setMenuIndex(
      (i) =>
        (i - 1 + Math.max(1, menuImages.length)) %
        Math.max(1, menuImages.length),
    );

  return (
    <main
      className="bg-background text-foreground min-h-screen font-[var(--font-poppins),sans-serif]"
    >
      {/* Floating Menu Button - Fixed Top Left */}
      <button
        type="button"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className={`fixed left-6 top-6 z-[9999] flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border bg-black/80 text-neon-gold backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-neon-gold hover:shadow-[0_0_30px_rgba(241,201,50,0.35)] ${isMenuOpen
          ? "border-neon-gold shadow-[0_0_32px_rgba(241,201,50,0.38)]"
          : "border-neon-gold/40 shadow-[0_0_25px_rgba(241,201,50,0.25)]"
          }`}
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={isMenuOpen}
        aria-controls="floating-menu"
      >
        <span className="relative flex h-5 w-6 flex-col justify-center gap-1">
          <span className="block h-0.5 w-full bg-current" />
          <span className="block h-0.5 w-full bg-current" />
        </span>
      </button>

      {isMenuOpen ? (
        <nav
          id="floating-menu"
          className="fixed left-6 top-20 z-9999 w-56 overflow-hidden border border-neon-gold/35 bg-black/85 p-2 text-sm text-foreground shadow-[0_0_34px_rgba(241,201,50,0.22)] backdrop-blur-xl"
          aria-label="Floating menu"
        >
          {[

            { label: "Blog", href: "#blog" },

          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="group flex items-center justify-between rounded-md px-4 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-foreground/80 transition-all duration-200 hover:bg-neon-gold/10 hover:text-neon-gold hover:shadow-[inset_0_0_18px_rgba(241,201,50,0.08)]"
            >
              <span>{item.label}</span>
              <span
                className="h-1.5 w-1.5 rounded-full bg-neon-gold/45 shadow-[0_0_10  px_rgba(241,201,50,0.45)] transition-all duration-200 group-hover:bg-neon-gold group-hover:shadow-[0_0_14px_rgba(241,201,50,0.8)]"
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>
      ) : null}

      {/* Hero - Full Viewport */}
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

      {/* ── PARTY CTA SECTION ── */}
      <section
        id="make-your-move"
        className="relative min-h-[90vh] py-20 px-6 overflow-hidden flex"
      >
        {/* Party background base */}
        <div className="absolute inset-0" style={{ background: "#07071a" }} />

        {/* Animated party orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="party-orb party-orb-a absolute w-[500px] h-[500px] rounded-full"
            style={{
              left: "-10%",
              top: "-20%",
              background:
                "radial-gradient(circle, rgba(191,3,251,0.25) 0%, transparent 60%)",
              filter: "blur(60px)",
              animation: "party-orb-a 2s ease-in-out infinite",
            }}
          />
          <div
            className="party-orb party-orb-b absolute w-[400px] h-[400px] rounded-full"
            style={{
              right: "-5%",
              top: "-10%",
              background:
                "radial-gradient(circle, rgba(0,242,197,0.2) 0%, transparent 60%)",
              filter: "blur(50px)",
              animation: "party-orb-b 1.7s ease-in-out infinite 0.4s",
            }}
          />
          <div
            className="party-orb party-orb-c absolute w-[600px] h-[600px] rounded-full"
            style={{
              left: "30%",
              bottom: "-30%",
              background:
                "radial-gradient(circle, rgba(241,201,50,0.18) 0%, transparent 60%)",
              filter: "blur(70px)",
              animation: "party-orb-c 2.3s ease-in-out infinite 0.8s",
            }}
          />
          <div
            className="party-orb party-orb-d absolute w-[350px] h-[350px] rounded-full"
            style={{
              right: "20%",
              bottom: "-5%",
              background:
                "radial-gradient(circle, rgba(255,84,0,0.22) 0%, transparent 60%)",
              filter: "blur(45px)",
              animation: "party-orb-a 1.9s ease-in-out infinite 1.2s",
            }}
          />

          {/* Dot grid overlay */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "30px 30px",
            }}
          />

          {/* Scanline shimmer */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.015) 3px, rgba(255,255,255,0.015) 4px)",
            }}
          />
        </div>

        {/* Top border neon line */}
        <div
          className="border-chase-line absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, #bf03fb, #f1c932, #0df2c5, #ff5400, transparent)",
            animation: "border-chase 2s linear infinite",
          }}
        />
        <div
          className="border-chase-line border-chase-line-rev absolute bottom-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, #ff5400, #0df2c5, #f1c932, #bf03fb, transparent)",
            animation: "border-chase 2s linear infinite reverse",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col justify-center flex-1">
          <p
            className="text-[10px] tracking-[6px] uppercase font-semibold mb-3"
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              color: "#0df2c5",
              textShadow: "0 0 15px rgba(0,242,197,0.6)",
            }}
          >
            Make your move
          </p>
          <h2
            className="text-3xl md:text-5xl font-black mb-3"
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              color: "#fff",
              letterSpacing: "-0.02em",
            }}
          >
            The night doesn&apos;t wait —{" "}
            <span
              className="shine-scroll relative inline-block"
              style={{
                background:
                  "linear-gradient(90deg,#f1c932,#ff5400,#bf03fb,#0df2c5)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundSize: "200% auto",
                animation: "shine 2.5s linear infinite",
              }}
            >
              neither should you.
            </span>
          </h2>
          <p
            className="text-sm text-gray-400 mb-10"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Reserve a table, catch the latest events, host an event, or partner
            with us.
          </p>

          {/* 4 CTA Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-4 w-full max-w-5xl mx-auto md:min-h-[44vh]">
            {/* Reserve Table */}
            <a
              href={reservationFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex w-full items-center justify-center overflow-hidden border-2 px-7 py-6 text-center text-[18px] font-extrabold uppercase tracking-[0.2em] transition-all duration-300 md:py-7 md:text-sm"
              style={{
                fontFamily: "var(--font-poppins), sans-serif",
                borderColor: "#f1c932",
                color: "#f1c932",
                boxShadow:
                  "0 0 42px rgba(241,201,50,0.45), inset 0 0 22px rgba(241,201,50,0.1)",
              }}
            >
              <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
                Reserve Table
              </span>
              <div className="absolute inset-0 -translate-x-full transform bg-[#f1c932] transition-transform duration-500 ease-out group-hover:translate-x-0" />
            </a>

            {/* View Events → Upcoming events */}
            <button
              type="button"
              aria-label="View upcoming events"
              onClick={() => {
                document
                  .getElementById("events")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group relative w-full overflow-hidden border-2 px-6 py-6 text-[20px] font-bold uppercase tracking-[0.2em] transition-all duration-300 md:h-full md:py-7 md:text-sm"
              style={{
                fontFamily: "var(--font-poppins), sans-serif",
                borderColor: "#bf03fb",
                color: "#bf03fb",
                boxShadow:
                  "0 0 20px rgba(191,3,251,0.2), inset 0 0 20px rgba(191,3,251,0.05)",
              }}
            >
              <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                View Events
              </span>
              <div className="absolute inset-0 -translate-x-full transform bg-[#bf03fb] transition-transform duration-500 ease-out group-hover:translate-x-0" />
            </button>

            {/* Reserve for Events */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex w-full items-center justify-center overflow-hidden border-2 px-7 py-6 text-center text-[18px] font-extrabold uppercase tracking-[0.2em] transition-all duration-300 md:py-7 md:text-sm"
              style={{
                fontFamily: "var(--font-poppins), sans-serif",
                borderColor: "#0df2c5",
                color: "#0df2c5",
                boxShadow:
                  "0 0 20px rgba(0,242,197,0.2), inset 0 0 20px rgba(0,242,197,0.05)",
              }}
            >
              <span className="relative z-10 group-hover:text-black transition-colors duration-300">
                Reserve for Events
              </span>
              <div className="absolute inset-0 bg-[#0df2c5] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
            </a>

            {/* Sponsorships */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex w-full items-center justify-center overflow-hidden border-2 px-7 py-6 text-center text-[18px] font-extrabold uppercase tracking-[0.2em] transition-all duration-300 md:py-7 md:text-sm"
              style={{
                fontFamily: "var(--font-poppins), sans-serif",
                borderColor: "#ff5400",
                color: "#ff5400",
                boxShadow:
                  "0 0 20px rgba(255,84,0,0.2), inset 0 0 20px rgba(255,84,0,0.05)",
              }}
            >
              <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                Sponsorships
              </span>
              <div className="absolute inset-0 bg-[#ff5400] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
            </a>
          </div>
        </div>
      </section>
      <section
        id="experience-section"
        ref={experienceVideoRef}
        className="relative min-h-[80vh] flex items-center justify-center overflow-hidden"
      >
        {/* Video Background */}
        <video
          ref={experienceVideoElementRef}
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster={experienceVideoPosterUrl}
          className="absolute inset-0 w-full h-full object-cover"
        >
          {experienceVideoActive ? (
            <source src={experienceVideoUrl} type="video/mp4" />
          ) : null}
        </video>

        {/* VIDEO OVERLAY - Creates the subtle darkened effect over the video */}
        {/* Adjust bg-background/50 opacity: /40 = lighter, /60 = darker */}
        <div className="absolute inset-0 bg-background/50" />

        {/* Gradient fade edges - blends video into surrounding sections */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-80" />

        {/* Animated neon accents */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="experience-float-orb absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[100px]"
            style={{
              background:
                "radial-gradient(circle, rgba(241,201,50,0.2) 0%, transparent 70%)",
              animation: "float 8s ease-in-out infinite",
            }}
          />
          <div
            className="experience-float-orb absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-[80px]"
            style={{
              background:
                "radial-gradient(circle, rgba(191,3,251,0.15) 0%, transparent 70%)",
              animation: "float 6s ease-in-out infinite reverse",
            }}
          />
        </div>

        {/* Content overlay */}
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <div className="mb-8">
            <span
              className="inline-block text-[10px] tracking-[6px] uppercase text-neon-gold border border-neon-gold/30 px-6 py-2 font-sans font-semibold"
              style={{
                boxShadow:
                  "0 0 20px rgba(241,201,50,0.2), inset 0 0 20px rgba(241,201,50,0.05)",
              }}
            >
              Feel the energy
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 font-sans leading-tight">
            Where every night is <br className="hidden md:block" />
            <span
              className="shine-scroll relative inline-block"
              style={{
                background:
                  "linear-gradient(90deg, #f1c932 0%, #ff5400 25%, #bf03fb 50%, #0df2c5 75%, #f1c932 100%)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                animation: "shine 4s linear infinite",
              }}
            >
              legendary
            </span>
          </h2>
          <p className="text-muted text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
            Step into the heartbeat of Manila nightlife. Feel the bass drop.
            Lose yourself in the lights. Create memories that last forever.
          </p>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-neon-gold font-sans neon-glow-gold tabular-nums">
                <CountUp to={400} suffix="+" />
              </p>
              <p className="text-[11px] tracking-widest uppercase text-muted mt-2 font-sans">
                Capacity
              </p>
            </div>
            <div className="w-px h-12 bg-neon-gold/20 hidden md:block" />
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-neon-magenta font-sans neon-glow-magenta tabular-nums">
                <CountUp to={7} duration={1200} />
              </p>
              <p className="text-[11px] tracking-widest uppercase text-muted mt-2 font-sans">
                Nights
              </p>
            </div>
            <div className="w-px h-12 bg-neon-gold/20 hidden md:block" />
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-neon-cyan font-sans neon-glow-cyan tabular-nums">
                <CountUp to={100} suffix="%" />
              </p>
              <p className="text-[11px] tracking-widest uppercase text-muted mt-2 font-sans">
                Vibes
              </p>
            </div>
          </div>
        </div>

        {/* Bottom edge glow */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32"
          style={{
            background:
              "linear-gradient(to top, var(--background) 0%, transparent 100%)",
          }}
        />
      </section>

      {/* Info bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-neon-gold/10 bg-card/50 backdrop-blur-sm">
        {[
          {
            label: "Open hours",
            value: "8PM — 6AM",
            sub: "Monday to Sunday",
            accent: "neon-gold",
          },
          {
            label: "Location",
            value: "Poblacion, Makati",
            sub: "2nd Floor, 5021 P. Burgos St.",
            accent: "neon-cyan",
          },
          {
            label: "Reservations",
            value: "+639 566 186 896 (Whatsapp)",
            sub: "Contact us",
            accent: "neon-magenta",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="px-8 md:px-10 py-8 border-b md:border-b-0 md:border-r border-neon-gold/10 last:border-r-0 last:border-b-0 group hover:bg-neon-gold/5 transition-colors"
          >
            <p
              className={`text-[11px] tracking-[3px] uppercase mb-2 font-sans font-medium ${item.accent === "neon-gold"
                ? "text-neon-gold/60"
                : item.accent === "neon-cyan"
                  ? "text-neon-cyan/60"
                  : "text-neon-magenta/60"
                }`}
            >
              {item.label}
            </p>
            <p className="text-base font-semibold text-card-foreground font-sans">
              {item.value}
            </p>
            <p className="text-[12px] text-muted-foreground mt-1">{item.sub}</p>
          </div>
        ))}
      </div>

      {/* VIP Experience Section */}
      <section className="relative px-6 md:px-10 py-24 border-b border-neon-gold/10 overflow-hidden">
        {/* Decorative background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 60% at 80% 20%, rgba(241,201,50,0.06) 0%, transparent 50%)",
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-3 mb-6">
                <div
                  className="w-2 h-2 rounded-full bg-neon-gold"
                  style={{ boxShadow: "0 0 10px rgba(241,201,50,0.8)" }}
                />
                <p className="text-[11px] tracking-[5px] text-neon-gold uppercase font-sans font-semibold">
                  Bottle Packages
                </p>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-sans leading-tight">
                Elevate your night with{" "}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-neon-gold to-neon-orange">
                  premium packages
                </span>
              </h2>
              <p className="text-muted text-base md:text-lg leading-relaxed mb-8">
                Every package is built to keep the night going — choose your
                spirit, and we&apos;ll pair it with mixers, fries, and peanuts
                so all you have to do is enjoy. Six curated packages to match
                every vibe and budget.
              </p>

              {/* Package inclusions */}
              <div className="space-y-4 mb-10">
                {[
                  "Choose from Jose Cuervo, Patron, Johnnie Walker, Absolut & more",
                  "Every package includes soda water, Red Bull or Coke",
                  "Comes with crispy french fries & plated peanuts",
                  "Mineral water included to keep you going all night",
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-px bg-gradient-to-r from-neon-gold to-transparent" />
                    <p className="text-sm text-card-foreground">{feature}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* VIP Visual */}
            <div className="relative">
              <div className="aspect-4/5 relative overflow-hidden">
                {/* Glass carousel container */}
                <div
                  className="absolute inset-0 border border-white/10"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
                    boxShadow:
                      "0 0 70px rgba(191,3,251,0.10), 0 0 70px rgba(241,201,50,0.06)",
                    backdropFilter: "blur(10px)",
                  }}
                />

                {/* Cards (stacked, blurred behind) */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Prev */}
                  <div
                    className="absolute hidden md:block w-[78%] h-[88%] rounded-xl overflow-hidden border border-white/10"
                    style={{
                      transform: "translateX(-38%) scale(0.9) rotate(-6deg)",
                      opacity: 0.5,
                      filter: "blur(2px) saturate(0.9)",
                      transition: "transform 450ms ease, opacity 450ms ease",
                    }}
                  >
                    <Image
                      src={
                        menuImages[
                        (menuIndex - 1 + menuImages.length) %
                        menuImages.length
                        ]
                      }
                      alt="Menu preview previous"
                      fill
                      className="object-cover"
                      sizes="(min-width: 768px) 360px, 1px"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                  </div>

                  {/* Next */}
                  <div
                    className="absolute hidden md:block w-[78%] h-[88%] rounded-xl overflow-hidden border border-white/10"
                    style={{
                      transform: "translateX(38%) scale(0.9) rotate(6deg)",
                      opacity: 0.5,
                      filter: "blur(2px) saturate(0.9)",
                      transition: "transform 450ms ease, opacity 450ms ease",
                    }}
                  >
                    <Image
                      src={menuImages[(menuIndex + 1) % menuImages.length]}
                      alt="Menu preview next"
                      fill
                      className="object-cover"
                      sizes="(min-width: 768px) 360px, 1px"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                  </div>

                  {/* Current */}
                  <div
                    className="relative w-[86%] h-[92%] rounded-2xl overflow-hidden border"
                    style={{
                      borderColor: "rgba(241,201,50,0.24)",
                      boxShadow:
                        "0 0 90px rgba(241,201,50,0.10), 0 0 90px rgba(13,242,197,0.07)",
                      transition: "transform 450ms ease",
                    }}
                  >
                    <Image
                      src={menuImages[menuIndex]}
                      alt={`Menu image ${menuIndex + 1}`}
                      fill
                      className="object-contain bg-black/25"
                      sizes="(max-width: 1024px) 90vw, 520px"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 pointer-events-none bg-linear-to-b from-white/0 via-white/0 to-black/30" />
                  </div>
                </div>

                {/* Controls */}
                <button
                  type="button"
                  onClick={prevMenu}
                  aria-label="Previous menu image"
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full border border-white/15 bg-black/35 hover:bg-black/55 text-white/90 transition-colors"
                  style={{ boxShadow: "0 0 18px rgba(191,3,251,0.12)" }}
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={nextMenu}
                  aria-label="Next menu image"
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full border border-white/15 bg-black/35 hover:bg-black/55 text-white/90 transition-colors"
                  style={{ boxShadow: "0 0 18px rgba(13,242,197,0.12)" }}
                >
                  →
                </button>

                {/* Dots */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex gap-2">
                  {menuImages.map((_, i) => {
                    const active = i === menuIndex;
                    return (
                      <button
                        key={i}
                        type="button"
                        aria-label={`Go to menu image ${i + 1}`}
                        onClick={() => setMenuIndex(i)}
                        className="h-2 w-2 rounded-full transition-all"
                        style={{
                          background: active
                            ? "rgba(241,201,50,0.95)"
                            : "rgba(255,255,255,0.35)",
                          boxShadow: active
                            ? "0 0 12px rgba(241,201,50,0.45)"
                            : "none",
                          transform: active ? "scale(1.15)" : "scale(1)",
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floor plan & reservations */}
      <section
        id="floor-plan"
        className="relative border-b border-neon-gold/10 bg-card/25 px-6 py-24 md:px-10"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 40% at 50% 0%, rgba(241,201,50,0.07) 0%, transparent 55%), radial-gradient(ellipse 40% 50% at 100% 100%, rgba(13,242,197,0.05) 0%, transparent 45%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mb-2 h-px w-20 bg-gradient-to-r from-neon-gold via-neon-orange to-neon-magenta" />
          <p className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[5px] text-neon-gold">
            Plan your table
          </p>
          <h2 className="mb-4 font-sans text-3xl font-bold text-white md:text-5xl">
            Floor plan &amp; reservation details
          </h2>
          <p className="mb-10 max-w-3xl text-sm leading-relaxed text-muted md:text-base">
            Explore the layout of Neon Nights — dance floor, DJ booth, lounge
            couches, games, and bar — then match your crew size to the right
            spot. All minimums and capacities on the chart are in{" "}
            <strong className="text-card-foreground">
              Philippine Pesos (PHP)
            </strong>
            ; confirm the latest rates when you book.
          </p>

          <div className="relative mb-14 overflow-hidden rounded-2xl border border-neon-gold/25 bg-black/40 shadow-[0_0_60px_rgba(241,201,50,0.08),0_0_80px_rgba(13,242,197,0.05)]">
            <Image
              src={floorPlanReservationUrl}
              alt="Neon Nights Makati — floor plan map with table codes (T1–T26), bar stools (B1–B13), billiard and beer pong areas, and reservation pricing"
              width={2400}
              height={1350}
              className="h-auto w-full"
              sizes="(max-width: 768px) 100vw, 1152px"
              loading="lazy"
              fetchPriority="low"
            />
            <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
          </div>

          <div className="mb-12 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="mb-4 font-sans text-lg font-semibold text-neon-cyan">
                Reading the map
              </h3>
              <ul className="space-y-3 text-[14px] leading-relaxed text-muted">
                <li className="flex gap-3">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-cyan"
                    style={{ boxShadow: "0 0 10px rgba(13,242,197,0.7)" }}
                  />
                  <span>
                    <strong className="text-card-foreground">
                      Dance floor &amp; DJ booth
                    </strong>{" "}
                    sit at the heart of the room — lounge tables{" "}
                    <strong className="text-card-foreground">T1–T26</strong>{" "}
                    curve around them and continue along the perimeter walls for
                    a full view of the night.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-gold"
                    style={{ boxShadow: "0 0 10px rgba(241,201,50,0.7)" }}
                  />
                  <span>
                    <strong className="text-card-foreground">
                      Bar &amp; cocktail seating
                    </strong>{" "}
                    uses stool codes like{" "}
                    <strong className="text-card-foreground">B1–B13</strong>{" "}
                    along the bar rails — ideal for walk-up drinks and lighter
                    stays.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-magenta"
                    style={{ boxShadow: "0 0 10px rgba(191,3,251,0.7)" }}
                  />
                  <span>
                    <strong className="text-card-foreground">
                      Billiard, beer pong &amp; shisha
                    </strong>{" "}
                    zones are marked on the left and lower plan — perfect
                    add-ons before you hit the floor or between DJ sets.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/40" />
                  <span>
                    <strong className="text-card-foreground">
                      Entrance, stairs, restrooms &amp; storage
                    </strong>{" "}
                    are labeled for orientation; staff can help you pick the
                    best route for bottle service and large groups.
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-sans text-lg font-semibold text-neon-gold">
                Reservation snapshot
              </h3>
              <ul className="space-y-3 text-[14px] leading-relaxed text-muted">
                <li className="flex gap-3">
                  <span className="font-sans text-neon-gold">●</span>
                  <span>
                    <strong className="text-card-foreground">
                      Table couches:
                    </strong>{" "}
                    mix of 5–7 guest booths and linked{" "}
                    <strong className="text-card-foreground">12 PAX</strong>{" "}
                    combinations (e.g. paired tables) with tiered minimums from
                    PHP 5,000 up to PHP 15,000 on the chart — match the code on
                    the map to the list.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-sans text-neon-gold">●</span>
                  <span>
                    <strong className="text-card-foreground">
                      Billiard &amp; beer pong:
                    </strong>{" "}
                    smaller 2 PAX billiard slots, mid-size groups, and large
                    combined beer-pong blocks — each block shows PAX and minimum
                    on the graphic.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-sans text-neon-gold">●</span>
                  <span>
                    <strong className="text-card-foreground">
                      Cocktail tables &amp; bar chairs:
                    </strong>{" "}
                    cocktail tables for up to ~4 guests (per-chart minimum); bar
                    chairs as marked with{" "}
                    <strong className="text-card-foreground">
                      no consumable minimum
                    </strong>{" "}
                    on the plan.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-sans text-neon-gold">●</span>
                  <span>
                    <strong className="text-card-foreground">
                      Hours on plan:
                    </strong>{" "}
                    Monday–Sunday,{" "}
                    <strong className="text-card-foreground">
                      8:00 PM – 6:00 AM
                    </strong>{" "}
                    next day — same night-owl window as the rest of the site.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 md:flex-row md:items-center">
            <div className="text-[13px] leading-relaxed text-muted">
              <p className="mb-1 font-sans text-[11px] uppercase tracking-[3px] text-neon-gold/80">
                Bookings &amp; inquiries
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-lg font-semibold text-neon-gold transition-colors hover:text-neon-orange"
              >
                +639 566 186 896 (WhatsApp)
              </a>
              <p className="mt-2 max-w-md text-[12px] text-muted-foreground">
                5021 P. Burgos St., Brgy. Poblacion, Makati City — same number
                for table holds, packages, and general questions.
              </p>
            </div>
            <a
              href={reservationFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center border border-neon-gold/50 bg-neon-gold/10 px-8 py-3 font-sans text-[12px] font-semibold uppercase tracking-[0.2em] text-neon-gold transition-colors hover:border-neon-gold hover:bg-neon-gold/20"
            >
              Reserve a table
            </a>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section
        id="about"
        className="px-6 md:px-10 py-24 border-b border-neon-gold/10 relative overflow-hidden"
      >
        {/* Subtle background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 50% 50% at 0% 50%, rgba(191,3,251,0.05) 0%, transparent 50%)",
          }}
        />

        <div className="relative z-10">
          <div className="w-20 h-px bg-gradient-to-r from-neon-magenta via-neon-gold to-neon-cyan mb-6" />
          <p className="text-[11px] tracking-[5px] text-neon-magenta uppercase mb-3 font-sans font-semibold">
            The experience
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-sans">
            More than just a night out
          </h2>
          <p className="text-muted text-sm md:text-lg leading-relaxed max-w-xl mb-14">
            Neon Nights is designed for those who seek more — premium cocktails,
            immersive sound, and an energy you won&apos;t find anywhere else.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "World-class sound",
                desc: "State-of-the-art Funktion-One sound system. Feel every beat vibrate through your soul.",
                icon: "magenta",
                accent: "border-neon-magenta/30 hover:border-neon-magenta/60",
              },
              {
                title: "Signature cocktails",
                desc: "Our expert mixologists craft drinks that glow as bright as our neon lights. Literally.",
                icon: "gold",
                accent: "border-neon-gold/30 hover:border-neon-gold/60",
              },
              {
                title: "Immersive lighting",
                desc: "Custom LED installations and laser shows synchronized to the music. Pure visual ecstasy.",
                icon: "cyan",
                accent: "border-neon-cyan/30 hover:border-neon-cyan/60",
              },
            ].map((card) => (
              <div
                key={card.title}
                className={`bg-card/80 backdrop-blur-sm p-10 border ${card.accent} transition-all group hover:bg-card`}
              >
                <div
                  className={`w-14 h-14 rounded-full mb-8 flex items-center justify-center ${card.icon === "magenta"
                    ? "bg-neon-magenta/10 border border-neon-magenta/40"
                    : card.icon === "gold"
                      ? "bg-neon-gold/10 border border-neon-gold/40"
                      : "bg-neon-cyan/10 border border-neon-cyan/40"
                    }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full ${card.icon === "magenta"
                      ? "bg-neon-magenta"
                      : card.icon === "gold"
                        ? "bg-neon-gold"
                        : "bg-neon-cyan"
                      }`}
                    style={{
                      boxShadow:
                        card.icon === "magenta"
                          ? "0 0 20px rgba(191,3,251,0.8)"
                          : card.icon === "gold"
                            ? "0 0 20px rgba(241,201,50,0.8)"
                            : "0 0 20px rgba(13,242,197,0.8)",
                    }}
                  />
                </div>
                <h3 className="text-lg font-semibold text-white mb-4 font-sans">
                  {card.title}
                </h3>
                <p className="text-[14px] text-muted leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        id="testimonials"
        className="px-6 md:px-10 py-24 border-b border-neon-gold/10 relative overflow-hidden bg-card/20"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 100% 0%, rgba(13,242,197,0.07) 0%, transparent 50%), radial-gradient(ellipse 45% 45% at 0% 100%, rgba(191,3,251,0.06) 0%, transparent 50%)",
          }}
        />

        <div className="relative z-10">
          <div className="w-20 h-px bg-gradient-to-r from-neon-cyan via-neon-magenta to-neon-gold mb-6" />
          <p className="text-[11px] tracking-[5px] text-neon-cyan uppercase mb-3 font-sans font-semibold">
            Voices from the floor
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-sans">
            What our guests are saying
          </h2>
          <p className="text-muted text-sm md:text-lg leading-relaxed max-w-2xl mb-14">
            Real nights, real energy — hear from people who&apos;ve lived the
            Neon Nights experience in Poblacion.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote:
                  "Very fun here, there is a show almost every hour with so many kinds of dances ! It's the first time I see midget dancing and they were so good! Thanks to Jaja who helped us have a great time and the DJ kept playing 90s hit songs 😂 However it took a while to get the bills sorted... The food was alright!!!! The lights were great!!!!",
                name: "Lamamao R.",
                tag: "Guest · Sep 2025",
                reviewLink: "https://share.google/W0aSfJxa4lkOQGcof",
                accent: "gold" as const,
                border: "border-neon-gold/25 hover:border-neon-gold/50",
                glow: "0 0 40px rgba(241,201,50,0.08)",
                star: "rgba(241,201,50,0.95)",
              },
              {
                quote: `Our New Go-To Bar! Awesome music, super friendly staff, and plenty of space to chill or dance. Everyone in our group loved it!`,
                name: "Ethan E.",
                tag: "Guest · Sep 2025",
                reviewLink: "https://share.google/v9NnIBlFMspRWuQ4q",
                accent: "magenta" as const,
                border: "border-neon-magenta/25 hover:border-neon-magenta/50",
                glow: "0 0 40px rgba(191,3,251,0.1)",
                star: "rgba(191,3,251,0.95)",
              },
              {
                quote: `It's great to celebrate occasions at this bar. It's enjoyable to watch the amazing performances. Their servers/waiters are also impressive because of their good service. Especially their marshals, I really feel very safe. They make us feel very welcome in their club because of their care and attention to us. That's where I also met marshal decs, he is very kind and humble.`,
                name: "Russel D.",
                tag: "Regular · Jan 2026",
                reviewLink: "https://share.google/AWV8Xs8sFrktoybVU",
                accent: "cyan" as const,
                border: "border-neon-cyan/25 hover:border-neon-cyan/50",
                glow: "0 0 40px rgba(13,242,197,0.09)",
                star: "rgba(13,242,197,0.95)",
              },
            ].map((t) => (
              <a
                key={t.name}
                href={t.reviewLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${t.name}'s Google review in a new tab`}
                title="Open Google review"
                className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
              >
                <blockquote
                  className={`relative flex h-full flex-col bg-card/85 backdrop-blur-sm border p-8 md:p-9 transition-all ${t.border}`}
                  style={{ boxShadow: t.glow }}
                >
                  <div
                    className="absolute top-0 left-8 right-8 h-px opacity-70"
                    style={{
                      background:
                        t.accent === "gold"
                          ? "linear-gradient(90deg, transparent, rgba(241,201,50,0.7), transparent)"
                          : t.accent === "magenta"
                            ? "linear-gradient(90deg, transparent, rgba(191,3,251,0.65), transparent)"
                            : "linear-gradient(90deg, transparent, rgba(13,242,197,0.65), transparent)",
                    }}
                  />
                  <div className="mb-5 flex gap-1" aria-hidden>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="text-[15px] leading-none"
                        style={{
                          color: t.star,
                          textShadow: `0 0 12px ${t.star}`,
                        }}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-[15px] md:text-base text-card-foreground leading-relaxed mb-8 grow font-sans">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="border-t border-white/10 pt-6">
                    <cite className="not-italic block text-sm font-semibold text-white font-sans tracking-tight">
                      {t.name}
                    </cite>
                    <p className="mt-1 text-[11px] tracking-[2px] uppercase text-muted font-sans">
                      {t.tag}
                    </p>
                  </footer>
                </blockquote>
              </a>
            ))}
          </div>

          <div className="mt-12 flex justify-end">
            <a
              href="https://share.google/gQ0GH6MOlNQ14Trce"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-neon-cyan/35 bg-card/90 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-neon-cyan shadow-[0_0_24px_rgba(13,242,197,0.15)] backdrop-blur-sm transition-all hover:border-neon-cyan/70 hover:text-white hover:shadow-[0_0_28px_rgba(13,242,197,0.28)] font-sans"
            >
              See Google Reviews
            </a>
          </div>
        </div>
      </section>

      {/* Events */}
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

      {/* Blog preview */}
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
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block overflow-hidden border border-white/10 bg-black/35 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-neon-gold/55 hover:shadow-[0_0_30px_rgba(241,201,50,0.14)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={getBlogPostImage(post)}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) calc(100vw - 3rem), 33vw"
                    loading="lazy"
                    fetchPriority="low"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                </div>

                <div className="p-6">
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
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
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

      {isGalleryOpen && (
        <GalleryModal
          isOpen={isGalleryOpen}
          onClose={() => setIsGalleryOpen(false)}
          images={galleryImages}
        />
      )}

      {/* Night logistics — hours, tables & entry */}
      <section className="px-6 md:px-10 py-24 border-b border-neon-gold/10 relative overflow-hidden bg-card/30">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-neon-gold" />
            <p className="text-[11px] tracking-[5px] text-neon-gold uppercase font-sans font-semibold">
              While you&apos;re planning
            </p>
            <div className="w-8 h-px bg-neon-gold" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-sans">
            Hours, tables & the little things
          </h2>
          <p className="text-muted text-sm md:text-base leading-relaxed max-w-2xl mx-auto mb-10">
            A quick snapshot of how the night runs, how to lock in a table, and
            what helps you get through the door without a hitch — so you can
            spend less time wondering and more time on the floor.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-card/60 border border-neon-gold/20 p-8">
              <h3 className="text-lg font-semibold text-neon-gold mb-4 font-sans">
                When we&apos;re open & how the room builds
              </h3>
              <ul className="space-y-3 text-[14px] text-muted">
                <li className="flex items-start gap-3">
                  <span className="text-neon-gold mt-1">✓</span>
                  <span>
                    Doors are{" "}
                    <strong className="text-card-foreground">8PM — 6AM</strong>{" "}
                    — we keep the lights low and the energy high until sunrise.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-neon-gold mt-1">✓</span>
                  <span>
                    DJs and the dance floor usually pick up as the night goes
                    on. Drop in early for cocktails and conversation, or arrive
                    later when the room is full tilt.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-neon-gold mt-1">✓</span>
                  <span>
                    Planning a long one? Grab water or a non-alcoholic option at
                    the bar anytime — our bartenders are happy to mix something
                    refreshing.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-card/60 border border-neon-magenta/20 p-8">
              <h3 className="text-lg font-semibold text-neon-magenta mb-4 font-sans">
                Tables, groups & entry
              </h3>
              <ul className="space-y-3 text-[14px] text-muted">
                <li className="flex items-start gap-3">
                  <span className="text-neon-magenta mt-1">✓</span>
                  <span>
                    Birthdays, reunions, or a bigger crew?{" "}
                    <a
                      href={reservationFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-card-foreground underline decoration-neon-magenta/35 underline-offset-2 transition-colors hover:text-neon-gold"
                    >
                      Reserve a table
                    </a>{" "}
                    via our form (opens in a new tab) so you have a home base —
                    or message us and we&apos;ll help you choose the right spot.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-neon-magenta mt-1">✓</span>
                  <span>
                    Corporate nights, brand launches, or private blocks — tell
                    us your headcount and vibe; we&apos;ll walk you through
                    packages and timing.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-neon-magenta mt-1">✓</span>
                  <span>
                    Neon Nights is{" "}
                    <strong className="text-card-foreground">21+</strong>.
                    Please bring a valid government ID so we can check you in at
                    the door.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <p className="mt-8 text-[13px] text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Find us at{" "}
            <strong className="text-card-foreground">
              5021 P. Burgos St., Poblacion, Makati
            </strong>
            . If anything about your visit is unclear, tap{" "}
            <strong className="text-card-foreground">Contact us</strong> —
            we&apos;re here to help you.
          </p>
        </div>
      </section>

      {/* Directions (Google Maps) */}
      <section
        ref={mapsSectionRef}
        className="px-6 md:px-10 py-24 border-b border-neon-gold/10 relative overflow-hidden"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 55% at 0% 50%, rgba(13,242,197,0.05) 0%, transparent 55%), radial-gradient(ellipse 55% 55% at 100% 40%, rgba(241,201,50,0.05) 0%, transparent 55%)",
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="w-20 h-px bg-gradient-to-r from-neon-cyan via-neon-gold to-neon-magenta mb-6" />
          <p className="text-[11px] tracking-[5px] text-neon-cyan uppercase mb-3 font-sans font-semibold">
            Directions
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-sans">
            Find Neon Nights in Poblacion
          </h2>
          <p className="text-muted text-sm md:text-lg leading-relaxed max-w-2xl mb-12">
            We&apos;re near{" "}
            <span className="text-card-foreground">Kalayaan Avenue</span> and{" "}
            <span className="text-card-foreground">Makati Avenue</span>. Tap
            below for turn-by-turn directions.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="bg-card/70 backdrop-blur-sm border border-neon-gold/15 p-8">
              <h3 className="text-lg font-semibold text-white mb-3 font-sans">
                Address
              </h3>
              <p className="text-[14px] text-muted leading-relaxed">
                2nd Floor, 5021 P. Burgos St., Poblacion, Makati
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center border border-neon-cyan/40 bg-neon-cyan/10 px-6 py-3 font-sans text-[12px] font-semibold uppercase tracking-[0.2em] text-neon-cyan transition-colors hover:border-neon-cyan/70 hover:bg-neon-cyan/15"
                  style={{ boxShadow: "0 0 24px rgba(13,242,197,0.12)" }}
                >
                  Open in Google Maps
                </a>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-[12px] tracking-[3px] uppercase text-muted font-sans">
                  Nearby
                </p>
                <p className="mt-2 text-[13px] text-muted-foreground leading-relaxed">
                  Kalayaan Ave • Makati Ave • P. Burgos St.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-neon-gold/15 bg-black/35">
              {mapsEmbedReady ? (
                <iframe
                  title="Neon Nights location on Google Maps"
                  src={googleMapsEmbedUrl}
                  loading="lazy"
                  className="w-full h-[360px] md:h-[420px]"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex min-h-[360px] flex-col items-center justify-center gap-5 bg-gradient-to-b from-black/60 to-black/80 px-6 py-12 md:min-h-[420px]">
                  <p className="max-w-sm text-center text-sm text-muted">
                    The interactive map loads only when you need it — saving
                    data and avoiding extra third-party requests on first paint.
                  </p>
                  <button
                    type="button"
                    onClick={() => setMapsEmbedReady(true)}
                    className="inline-flex items-center justify-center border border-neon-gold/45 bg-neon-gold/10 px-8 py-3 font-sans text-[12px] font-semibold uppercase tracking-[0.2em] text-neon-gold transition-colors hover:border-neon-gold/80 hover:bg-neon-gold/20"
                  >
                    View interactive map
                  </button>
                  <a
                    href={googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12px] text-neon-cyan/90 underline decoration-neon-cyan/30 underline-offset-4 transition-colors hover:text-neon-cyan"
                  >
                    Open in Google Maps instead
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="contact"
        className="px-6 md:px-10 py-28 relative overflow-hidden"
      >
        {/* Background effects */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(241,201,50,0.1) 0%, transparent 50%), radial-gradient(ellipse 60% 60% at 30% 70%, rgba(191,3,251,0.08) 0%, transparent 50%)",
          }}
        />

        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <p className="text-[11px] tracking-[6px] text-neon-gold uppercase mb-4 font-sans font-semibold">
            Your night awaits
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 font-sans leading-tight">
            Ready to{" "}
            <span
              className="relative inline-block text-transparent bg-clip-text"
              style={{
                background: "linear-gradient(90deg, #f1c932, #ff5400, #bf03fb)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              feel alive?
            </span>
          </h2>
          <p className="text-muted text-lg md:text-xl leading-relaxed mb-12">
            Reserve your spot now. The best nights don&apos;t wait — and neither
            should you.
          </p>
          <div className="flex gap-5 justify-center flex-wrap">
            <a
              href={reservationFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-block overflow-hidden bg-neon-gold px-12 py-5 font-sans text-[13px] font-bold uppercase tracking-widest text-background"
              style={{
                boxShadow: "0 0 40px rgba(241,201,50,0.3)",
              }}
            >
              <span className="relative z-10">Reserve a table</span>
              <div className="absolute inset-0 bg-gradient-to-r from-neon-orange to-neon-magenta opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-neon-gold/50 text-neon-gold px-12 py-5 text-[13px] tracking-widest uppercase hover:bg-neon-gold/10 hover:border-neon-gold transition-all font-sans font-medium"
            >
              Contact us
            </a>
          </div>

          {/* Contact info */}
          <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 text-[13px] text-muted">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neon-gold transition-colors"
            >
              +639 566 186 896
            </a>
            <span className="hidden md:block text-neon-gold/30">|</span>
            <a
              href="mailto:vip@neonnights@apcreativecorp.com"
              className="hover:text-neon-gold transition-colors"
            >
              neonnights@apcreativecorp.com
            </a>
            <span className="hidden md:block text-neon-gold/30">|</span>
            <span>5021 P. Burgos St., Poblacion, Makati</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative px-6 md:px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-neon-gold/20 bg-card/30">
        <div className="flex items-center gap-4">
          <Image
            src={brandLogoUrl}
            alt="Neon Nights"
            width={800}
            height={200}
            className="h-10 w-auto shrink-0 sm:h-11"
            sizes="120px"
            loading="lazy"
          />
          <p className="text-[12px] text-muted-foreground">
            © 2024 Neon Nights. All rights reserved.
          </p>
        </div>
        <div className="flex justify-center gap-8 md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
          {[
            {
              name: "Instagram",
              link: "https://www.instagram.com/neonnightsbarclub",
              icon: (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle
                    cx="17.3"
                    cy="6.7"
                    r="0.9"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              ),
            },
            {
              name: "Facebook",
              link: "https://www.facebook.com/neonnightsbarclub",
              icon: (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="currentColor"
                >
                  <path d="M13.5 22v-8h2.7l.4-3H13.5V9.1c0-.9.3-1.6 1.6-1.6h1.6V4.8c-.8-.1-1.8-.2-3-.2-2.9 0-4.9 1.8-4.9 5V11H6v3h2.9v8h4.6z" />
                </svg>
              ),
            },
            {
              name: "Tiktok",
              link: "https://www.tiktok.com/@neonnightsbarclub",
              icon: (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="currentColor"
                >
                  <path d="M16.6 3c.5 3 2.4 4.8 5.4 5.1v3c-1.8.1-3.7-.5-5.1-1.6V16c0 3.6-2.9 6-6.4 6-3.1 0-5.5-2.5-5.5-5.6 0-3.7 3.4-6.4 7.1-5.4v3.2c-.3-.1-.6-.1-.9-.1-1.5 0-2.8 1.3-2.8 2.9 0 1.6 1.2 2.9 2.8 2.9 1.8 0 3-.9 3-3.5V3h2.4z" />
                </svg>
              ),
            },
            {
              name: "YouTube",
              link: "https://www.youtube.com/@neonnightsbarclub4919",
              icon: (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="currentColor"
                >
                  <path d="M21.6 7.3a3 3 0 0 0-2.1-2.1C17.6 4.7 12 4.7 12 4.7s-5.6 0-7.5.5A3 3 0 0 0 2.4 7.3 31.4 31.4 0 0 0 2 12a31.4 31.4 0 0 0 .4 4.7 3 3 0 0 0 2.1 2.1c1.9.5 7.5.5 7.5.5s5.6 0 7.5-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 22 12a31.4 31.4 0 0 0-.4-4.7zM10.2 14.9V9.1L15.3 12l-5.1 2.9z" />
                </svg>
              ),
            },
          ].map((s) => (
            <a
              key={s.name}
              href={s.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.name}
              title={s.name}
              className="text-muted hover:text-neon-gold transition-colors"
            >
              <span className="sr-only">{s.name}</span>
              {s.icon}
            </a>
          ))}
        </div>
      </footer>

      {/* Global animations */}
      <style jsx>{`
        @keyframes pulse {
          0%,
          100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.8;
          }
        }
        @keyframes pulse-dot {
          0%,
          100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.12);
          }
        }
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        @keyframes shine {
          0% {
            background-position: 0% center;
          }
          100% {
            background-position: 200% center;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-beam {
            opacity: 0.35 !important;
          }
          .hero-astronaut {
            animation: none !important;
            opacity: 0.18 !important;
            transform: none !important;
          }
          .club-strobe {
            animation: none !important;
            opacity: 0.12 !important;
            transform: none !important;
          }
          .hero-neon-layer {
            animation: none !important;
            opacity: 0.18 !important;
            transform: none !important;
          }
          .disco-spot {
            animation: none !important;
            opacity: 0.22 !important;
            transform: none !important;
          }
          .hero-flicker {
            animation: none !important;
            opacity: 1 !important;
          }
          .shine-scroll {
            animation: none !important;
            background-position: 50% center !important;
          }
          .party-orb {
            animation: none !important;
            transform: none !important;
            opacity: 0.45 !important;
          }
          .border-chase-line {
            animation: none !important;
            background-position: 0 0 !important;
          }
          .experience-float-orb {
            animation: none !important;
            transform: none !important;
            opacity: 0.35 !important;
          }
        }

        /* ── CLUB LIGHTING OVERLAY (disco vibe, still optimized) ── */
        .hero-club {
          z-index: 0;
          opacity: 1;
        }

        .club-strobe {
          position: absolute;
          inset: 0;
          mix-blend-mode: screen;
          opacity: 0.18;
          will-change: opacity;
          background:
            radial-gradient(circle at 18% 28%, rgba(191, 3, 251, 0.12) 0%, transparent 38%),
            radial-gradient(circle at 82% 22%, rgba(0, 242, 197, 0.12) 0%, transparent 40%),
            radial-gradient(circle at 50% 46%, rgba(241, 201, 50, 0.1) 0%, transparent 44%),
            repeating-linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.05) 0px,
              rgba(255, 255, 255, 0.05) 1px,
              transparent 1px,
              transparent 18px
            );
          animation: club-strobe 6.4s ease-in-out infinite;
        }

        @keyframes club-strobe {
          0%,
          100% {
            opacity: 0.08;
          }
          9% {
            opacity: 0.22;
          }
          14% {
            opacity: 0.1;
          }
          38% {
            opacity: 0.28;
          }
          44% {
            opacity: 0.12;
          }
          67% {
            opacity: 0.3;
          }
          72% {
            opacity: 0.1;
          }
        }

        /* ── HERO NEON BACKGROUND LAYERS (low-memory) ── */
        .hero-neon-bg {
          z-index: 0;
          opacity: 1;
        }

        /* ── HERO ASTRONAUT ── */
        .hero-astronaut {
          right: -10%;
          top: 10%;
          opacity: 0.34;
          filter: drop-shadow(0 0 18px rgba(191, 3, 251, 0.22))
            drop-shadow(0 0 26px rgba(0, 242, 197, 0.16));
          transform-origin: 50% 50%;
          will-change: transform, opacity;
          animation: astronaut-float 6.5s ease-in-out infinite,
            astronaut-fade-loop 8.8s ease-in-out infinite;
        }

        @media (min-width: 768px) {
          .hero-astronaut {
            right: -2%;
            top: 8%;
            opacity: 0.4;
          }
        }

        @keyframes astronaut-float {
          0%,
          100% {
            transform: translate3d(0, 0, 0) rotate(-4deg) scale(1);
          }
          50% {
            transform: translate3d(-10px, -18px, 0) rotate(4deg) scale(1.03);
          }
        }

        /* Fade out → snap back invisible → fade in */
        @keyframes astronaut-fade-loop {
          0% {
            opacity: 0;
          }
          12% {
            opacity: 0.34;
          }
          70% {
            opacity: 0.34;
          }
          88% {
            opacity: 0;
          }
          100% {
            opacity: 0;
          }
        }

        .hero-neon-layer {
          position: absolute;
          inset: -35%;
          border-radius: 9999px;
          mix-blend-mode: screen;
          filter: blur(34px);
          opacity: 0.22;
          transform-origin: 50% 20%;
          will-change: transform, opacity;
        }

        /* Big rotating conic “disco” wash */
        .hero-neon-layer-a {
          background: conic-gradient(
            from 190deg at 50% 20%,
            rgba(0, 242, 197, 0.22),
            transparent 40deg,
            rgba(191, 3, 251, 0.2),
            transparent 120deg,
            rgba(241, 201, 50, 0.2),
            transparent 210deg,
            rgba(255, 84, 0, 0.16),
            transparent 360deg
          );
          animation: hero-neon-rotate 14s linear infinite,
            hero-neon-flash 5.2s ease-in-out infinite;
        }

        /* Secondary radial “hot spots” to add depth */
        .hero-neon-layer-b {
          inset: -25%;
          opacity: 0.16;
          filter: blur(38px);
          background: radial-gradient(
              closest-side at 28% 22%,
              rgba(191, 3, 251, 0.22) 0%,
              transparent 62%
            ),
            radial-gradient(
              closest-side at 72% 18%,
              rgba(0, 242, 197, 0.18) 0%,
              transparent 60%
            ),
            radial-gradient(
              closest-side at 50% 44%,
              rgba(241, 201, 50, 0.16) 0%,
              transparent 64%
            );
          animation: hero-neon-drift 10.5s ease-in-out infinite,
            hero-neon-flash 6.3s ease-in-out infinite 0.8s;
        }

        @keyframes hero-neon-rotate {
          0% {
            transform: rotate(0deg) scale(1);
          }
          100% {
            transform: rotate(360deg) scale(1);
          }
        }

        @keyframes hero-neon-drift {
          0%,
          100% {
            transform: rotate(-6deg) translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: rotate(8deg) translate3d(22px, 16px, 0) scale(1.03);
          }
        }

        /* “Flash” is an opacity pulse (no strobe) */
        @keyframes hero-neon-flash {
          0%,
          100% {
            opacity: 0.16;
          }
          42% {
            opacity: 0.32;
          }
          55% {
            opacity: 0.2;
          }
          72% {
            opacity: 0.36;
          }
        }

        /* ── HERO DISCO LIGHTS (mobile-first, GPU-friendly) ── */
        .hero-disco {
          z-index: 0;
          opacity: 0.9;
        }

        .disco-spot {
          position: absolute;
          width: min(120vw, 520px);
          aspect-ratio: 1 / 1;
          border-radius: 9999px;
          mix-blend-mode: screen;
          filter: blur(22px);
          opacity: 0.48;
          will-change: transform;
          background:
            radial-gradient(
              closest-side at 50% 12%,
              rgba(241, 201, 50, 0.28) 0%,
              rgba(191, 3, 251, 0.2) 28%,
              rgba(0, 242, 197, 0.14) 48%,
              transparent 70%
            ),
            conic-gradient(
              from 210deg at 50% 10%,
              rgba(0, 242, 197, 0.22),
              transparent 52deg,
              rgba(191, 3, 251, 0.22),
              transparent 140deg,
              rgba(241, 201, 50, 0.2),
              transparent 220deg,
              rgba(255, 84, 0, 0.18),
              transparent 360deg
            );
        }

        .disco-spot-a {
          left: -36%;
          top: -34%;
          animation: disco-sweep-a 7.5s ease-in-out infinite;
        }

        .disco-spot-b {
          right: -38%;
          top: -30%;
          opacity: 0.42;
          filter: blur(24px);
          animation: disco-sweep-b 8.4s ease-in-out infinite;
        }

        .disco-spot-c {
          left: 50%;
          top: -22%;
          width: min(130vw, 620px);
          opacity: 0.26;
          filter: blur(28px);
          transform: translateX(-50%);
          animation: disco-sweep-c 10.2s ease-in-out infinite;
        }

        @keyframes disco-sweep-a {
          0%,
          100% {
            transform: rotate(-10deg) translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: rotate(16deg) translate3d(26px, 18px, 0) scale(1.06);
          }
        }

        @keyframes disco-sweep-b {
          0%,
          100% {
            transform: rotate(14deg) translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: rotate(-18deg) translate3d(-22px, 20px, 0) scale(1.05);
          }
        }

        @keyframes disco-sweep-c {
          0%,
          100% {
            transform: translateX(-50%) rotate(0deg) scale(1);
          }
          50% {
            transform: translateX(-50%) rotate(10deg) scale(1.04);
          }
        }

        /* ── NEON TEXT FLICKERS ── */
        @keyframes neon-flicker-cyan {
          0%,
          19%,
          21%,
          23%,
          25%,
          54%,
          56%,
          100% {
            opacity: 1;
          }
          20%,
          24%,
          55% {
            opacity: 0.5;
          }
        }
        @keyframes neon-flicker-magenta {
          0%,
          18%,
          22%,
          60%,
          100% {
            opacity: 1;
          }
          19%,
          21%,
          59%,
          61% {
            opacity: 0.4;
          }
        }
        @keyframes neon-flicker-gold {
          0%,
          30%,
          33%,
          70%,
          100% {
            opacity: 1;
          }
          31%,
          32%,
          71% {
            opacity: 0.6;
          }
        }
        @keyframes neon-flicker-orange {
          0%,
          45%,
          47%,
          80%,
          100% {
            opacity: 1;
          }
          46%,
          79%,
          81% {
            opacity: 0.45;
          }
        }

        /* ── PARTY SECTION ORBS ── */
        @keyframes party-orb-a {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(60px, -40px) scale(1.2);
          }
        }
        @keyframes party-orb-b {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(-50px, 50px) scale(0.85);
          }
        }
        @keyframes party-orb-c {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(40px, 30px) scale(1.15);
          }
        }

        /* ── TOP/BOTTOM BORDER CHASE ── */
        @keyframes border-chase {
          0% {
            background-position: -100% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
      `}</style>

      {/* Chat/Support Button - Fixed Bottom Right */}
      <button
        type="button"
        onClick={() => {
          setMusicOn((v) => {
            const next = !v;
            if (!next) setNeedsAudioGesture(false);
            try {
              window.localStorage.setItem("nn_music_enabled", next ? "1" : "0");
            } catch { }
            return next;
          });
        }}
        className={`fixed bottom-24 right-6 z-50 w-8 h-8 rounded-full flex items-center justify-center group transition-all duration-300 hover:scale-110 bg-transparent backdrop-blur-sm ${musicOn
          ? "border-2 border-neon-gold/80"
          : "border border-white/25 hover:border-white/40"
          }`}
        aria-label={musicOn ? "Turn music off" : "Turn music on"}
      >
        {/* Speaker icon */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          className={musicOn ? "text-neon-gold" : "text-foreground/80"}
          aria-hidden="true"
        >
          <path
            d="M11 5L6 9H3V15H6L11 19V5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            fill="none"
          />
          {musicOn ? (
            <>
              <path
                d="M15.5 8.5C16.9 9.9 16.9 14.1 15.5 15.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M18 6C20.5 8.5 20.5 15.5 18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </>
          ) : (
            <path
              d="M20 4L4 20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          )}
        </svg>

        <span className="absolute right-full mr-3 px-3 py-2 bg-card text-foreground text-xs font-sans rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-neon-gold/20">
          {musicOn ? "Music: On" : "Music: Off"}
        </span>
      </button>

      {!musicOn || needsAudioGesture ? (
        <button
          type="button"
          onClick={() => {
            setMusicOn(true);
          }}
          className="fixed bottom-24 right-16 z-[60] rounded-full border border-neon-gold/35 bg-card/90 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-neon-gold shadow-[0_0_24px_rgba(241,201,50,0.18)] backdrop-blur-sm"
          aria-label="Tap to enable sound"
        >
          Tap to enable sound
        </button>
      ) : null}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-neon-gold/35 bg-card/90 text-neon-gold shadow-[0_0_24px_rgba(241,201,50,0.18)] backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-neon-gold/60 hover:shadow-[0_0_28px_rgba(241,201,50,0.28)]"
        aria-label="Chat with us on WhatsApp"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M19.05 4.91A9.816 9.816 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.73 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01ZM12.04 20.15h-.01a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.21 8.21 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.98-.15.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42-.15-.01-.31-.01-.48-.01-.16 0-.43.06-.66.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1.01 2.55.12.16 1.74 2.66 4.22 3.73.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.68-1.18.2-.58.2-1.07.15-1.18-.06-.1-.22-.16-.47-.28Z" />
        </svg>

        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded border border-neon-gold/20 bg-card px-3 py-2 font-sans text-xs text-foreground opacity-0 transition-opacity group-hover:opacity-100">
          Chat on WhatsApp
        </span>
      </a>

    </main>
  );
}
