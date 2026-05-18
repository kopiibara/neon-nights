"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import FloatingActions from "./FloatingActions";
import FloatingMenu from "./FloatingMenu";
import HomeAnimations from "./HomeAnimations";
import SiteFooter from "./SiteFooter";
import { MUSIC_SOURCE_URLS } from "./home-content";
import AboutSection from "./sections/AboutSection";
import BlogPreviewSection from "./sections/BlogPreviewSection";
import BottlePackagesSection from "./sections/BottlePackagesSection";
import ContactSection from "./sections/ContactSection";
import DirectionsSection from "./sections/DirectionsSection";
import EventsSection from "./sections/EventsSection";
import ExperienceVideoSection from "./sections/ExperienceVideoSection";
import FloorPlanSection from "./sections/FloorPlanSection";
import GallerySection from "./sections/GallerySection";
import HeroSection from "./sections/HeroSection";
import InfoBar from "./sections/InfoBar";
import PartyCtaSection from "./sections/PartyCtaSection";
import PlanningSection from "./sections/PlanningSection";
import TestimonialsSection from "./sections/TestimonialsSection";

const GalleryModal = dynamic(() => import("@/components/GalleryModal"), { ssr: false, loading: () => null });

function shuffleInPlace<T>(items: T[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

export default function HomePageClient() {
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
    <main className="bg-background text-foreground min-h-screen font-[var(--font-poppins),sans-serif]">
      <FloatingMenu isOpen={isMenuOpen} onOpenChange={setIsMenuOpen} />
      <HeroSection />
      <PartyCtaSection />
      <ExperienceVideoSection sectionRef={experienceVideoRef} videoRef={experienceVideoElementRef} isActive={experienceVideoActive} />
      <InfoBar />
      <BottlePackagesSection menuImages={menuImages} menuIndex={menuIndex} setMenuIndex={setMenuIndex} nextMenu={nextMenu} prevMenu={prevMenu} />
      <FloorPlanSection />
      <AboutSection />
      <TestimonialsSection />
      <EventsSection />
      <BlogPreviewSection />
      <GallerySection onOpenGallery={() => setIsGalleryOpen(true)} />
      {isGalleryOpen ? <GalleryModal isOpen={isGalleryOpen} onClose={() => setIsGalleryOpen(false)} images={galleryImages} /> : null}
      <PlanningSection />
      <DirectionsSection sectionRef={mapsSectionRef} isEmbedReady={mapsEmbedReady} onEmbedReadyChange={setMapsEmbedReady} />
      <ContactSection />
      <SiteFooter />
      <HomeAnimations />
      <FloatingActions musicOn={musicOn} needsAudioGesture={needsAudioGesture} setMusicOn={setMusicOn} setNeedsAudioGesture={setNeedsAudioGesture} />
    </main>
  );
}
