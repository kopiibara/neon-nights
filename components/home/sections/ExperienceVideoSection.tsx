"use client";

import type { RefObject } from "react";
import CountUp from "../CountUp";
import { experienceVideoPosterUrl, experienceVideoUrl } from "../home-content";

type Props = { sectionRef: RefObject<HTMLElement | null>; videoRef: RefObject<HTMLVideoElement | null>; isActive: boolean; };

export default function ExperienceVideoSection({ sectionRef, videoRef, isActive }: Props) {
  const experienceVideoRef = sectionRef;
  const experienceVideoElementRef = videoRef;
  const experienceVideoActive = isActive;

  return (
    <>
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
    </>
  );
}
