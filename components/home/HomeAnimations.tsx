export default function HomeAnimations() {
  return (
    <style jsx global>{`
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
  );
}
