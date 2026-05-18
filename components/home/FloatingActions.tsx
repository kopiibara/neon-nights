"use client";

import type { Dispatch, SetStateAction } from "react";
import { whatsappUrl } from "./home-content";

type Props = { musicOn: boolean; needsAudioGesture: boolean; setMusicOn: Dispatch<SetStateAction<boolean>>; setNeedsAudioGesture: Dispatch<SetStateAction<boolean>>; };

export default function FloatingActions({ musicOn, needsAudioGesture, setMusicOn, setNeedsAudioGesture }: Props) {
  return (
    <>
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
    </>
  );
}
