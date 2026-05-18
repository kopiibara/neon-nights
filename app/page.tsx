"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { blogPosts, getBlogPostImage } from "@/lib/blogPosts";
import HomePageClient from "@/components/home/HomePageClient";

const GalleryModal = dynamic(() => import("@/components/GalleryModal"), {
  ssr: false,
  loading: () => null,
});

const brandLogoUrl =
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/N%20logo.png";

const floorPlanReservationUrl =
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/neon-nights-table-reservation.jpg";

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
  return <HomePageClient />;
}
