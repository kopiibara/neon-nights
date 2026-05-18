import Image from "next/image";
import { brandLogoUrl } from "./home-content";

export default function SiteFooter() {
  return (
    <>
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
    </>
  );
}
