"use client";

import type { RefObject } from "react";
import { googleMapsDirectionsUrl, googleMapsEmbedUrl } from "../home-content";

type Props = { sectionRef: RefObject<HTMLElement | null>; isEmbedReady: boolean; onEmbedReadyChange: (isReady: boolean) => void; };

export default function DirectionsSection({ sectionRef, isEmbedReady, onEmbedReadyChange }: Props) {
  const mapsSectionRef = sectionRef;
  const mapsEmbedReady = isEmbedReady;
  const setMapsEmbedReady = onEmbedReadyChange;

  return (
    <>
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
    </>
  );
}
