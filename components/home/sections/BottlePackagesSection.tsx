"use client";

import Image from "next/image";

type Props = { menuImages: string[]; menuIndex: number; setMenuIndex: (index: number) => void; nextMenu: () => void; prevMenu: () => void; };

export default function BottlePackagesSection({ menuImages, menuIndex, setMenuIndex, nextMenu, prevMenu }: Props) {
  return (
    <>
      <section id="bottle-packages" className="relative px-6 md:px-10 py-24 border-b border-neon-gold/10 overflow-hidden">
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
    </>
  );
}
