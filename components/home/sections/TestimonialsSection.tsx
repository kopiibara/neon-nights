export default function TestimonialsSection() {
  return (
    <>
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
    </>
  );
}
