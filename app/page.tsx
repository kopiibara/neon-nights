"use client";

import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-background text-foreground min-h-screen font-body">
      {/* Hero - Full Viewport */}
      <section className="relative flex flex-col items-center justify-center text-center min-h-screen px-6 py-24 overflow-hidden">
        {/* Dark base with cosmic gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 30%, rgba(241,201,50,0.15) 0%, transparent 50%), radial-gradient(ellipse 100% 100% at 50% 50%, #050510 0%, #050510 100%)",
          }}
        />

        {/* Animated neon ambient glows */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 45% 35% at 50% 15%, rgba(241,201,50,0.18) 0%, transparent 55%)",
          }}
        />

        {/* Left magenta glow - animated */}
        <div
          className="absolute w-[600px] h-[600px] pointer-events-none rounded-full"
          style={{
            left: "-15%",
            top: "30%",
            background:
              "radial-gradient(circle, rgba(191,3,251,0.3) 0%, transparent 60%)",
            filter: "blur(40px)",
            animation: "glow-pulse-left 4s ease-in-out infinite",
          }}
        />

        {/* Right magenta glow - animated */}
        <div
          className="absolute w-[500px] h-[500px] pointer-events-none rounded-full"
          style={{
            right: "-10%",
            top: "40%",
            background:
              "radial-gradient(circle, rgba(191,3,251,0.25) 0%, transparent 60%)",
            filter: "blur(50px)",
            animation: "glow-pulse-right 5s ease-in-out infinite 1s",
          }}
        />

        {/* Central light beam effect - animated */}
        <div
          className="absolute left-1/2 top-0 -translate-x-1/2 w-[500px] h-full pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(241,201,50,0.15) 0%, rgba(191,3,251,0.1) 40%, transparent 70%)",
            filter: "blur(60px)",
            animation: "glow-breathe 3s ease-in-out infinite",
          }}
        />

        {/* Floating gold orb - top */}
        <div
          className="absolute w-[300px] h-[300px] pointer-events-none rounded-full"
          style={{
            left: "50%",
            top: "5%",
            transform: "translateX(-50%)",
            background:
              "radial-gradient(circle, rgba(241,201,50,0.2) 0%, transparent 60%)",
            filter: "blur(30px)",
            animation: "glow-float 6s ease-in-out infinite",
          }}
        />

        {/* Hero content */}
        <div className="relative z-10 max-w-4xl flex flex-col items-center">
          {/* NN Logo */}
          <div className="relative w-24 h-24 md:w-32 md:h-32 mb-10">
            <Image
              src="/images/logo-gold.png"
              alt="Neon Nights Logo"
              fill
              className="object-contain"
              style={{
                filter:
                  "brightness(0) saturate(100%) invert(74%) sepia(58%) saturate(600%) hue-rotate(5deg) brightness(95%)",
              }}
            />
          </div>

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
                animation: "pulse-dot 2s ease-in-out infinite",
              }}
            />
            <span className="text-[11px] tracking-[4px] text-neon-gold uppercase font-sans font-semibold">
              Open tonight • 8PM - 6AM
            </span>
          </div>

          {/* Headline with Neon Glow */}
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold leading-[1.05] tracking-tight mb-8 font-sans">
            <span
              className="block text-neon-gold"
              style={{
                textShadow:
                  "0 0 40px rgba(241,201,50,0.4), 0 0 80px rgba(241,201,50,0.2)",
              }}
            >
              Where The
            </span>
            <span
              className="block text-neon-magenta"
              style={{
                textShadow:
                  "0 0 40px rgba(191,3,251,0.5), 0 0 80px rgba(191,3,251,0.3), 0 0 120px rgba(191,3,251,0.2)",
              }}
            >
              Night Comes Alive
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base md:text-lg leading-relaxed mb-12 max-w-xl mx-auto text-gray-300">
            Experience the ultimate nightlife destination at Poblacion, Makati.
            <span className="text-neon-cyan"> World-class DJs</span>,
            <span className="text-neon-gold"> premium cocktails</span>, and an
            electric atmosphere that
            <span className="text-neon-magenta"> ignites your soul</span>.
          </p>

          {/* CTA Buttons */}
          <div className="flex gap-5 justify-center flex-wrap">
            <button
              className="relative bg-neon-gold text-background px-10 py-4 text-[12px] tracking-widest uppercase font-bold font-sans rounded-sm overflow-hidden group"
              style={{
                boxShadow: "0 0 30px rgba(241,201,50,0.3)",
              }}
            >
              <span className="relative z-10">Reserve Table</span>
              <div className="absolute inset-0 bg-gradient-to-r from-neon-orange to-neon-gold opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button
              className="border-2 border-neon-magenta/60 text-neon-magenta px-10 py-4 text-[12px] tracking-widest uppercase font-sans font-semibold rounded-sm hover:bg-neon-magenta/10 hover:border-neon-magenta transition-all"
              style={{
                boxShadow: "0 0 20px rgba(191,3,251,0.15)",
              }}
            >
              View Events
            </button>
          </div>
        </div>

        {/* Scroll to explore - Bottom Left - Clickable */}
        <button
          onClick={() => {
            document
              .getElementById("experience-section")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="absolute bottom-10 left-8 md:left-12 flex flex-col items-start gap-3 z-10 group cursor-pointer bg-transparent border-none"
        >
          <p className="text-[10px] tracking-[3px] uppercase text-muted font-sans group-hover:text-neon-gold transition-colors">
            Scroll to explore
          </p>
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            className="text-muted animate-bounce group-hover:text-neon-gold transition-colors"
          >
            <path
              d="M6 1V11M6 11L1 6M6 11L11 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </section>

      {/* VIDEO BACKGROUND SECTION */}
      <section
        id="experience-section"
        className="relative min-h-[80vh] flex items-center justify-center overflow-hidden"
      >
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-video.mp4"
            type="video/mp4"
          />
        </video>

        {/* VIDEO OVERLAY - Creates the subtle darkened effect over the video */}
        {/* Adjust bg-background/50 opacity: /40 = lighter, /60 = darker */}
        <div className="absolute inset-0 bg-background/50" />

        {/* Gradient fade edges - blends video into surrounding sections */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-80" />

        {/* Animated neon accents */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[100px]"
            style={{
              background:
                "radial-gradient(circle, rgba(241,201,50,0.2) 0%, transparent 70%)",
              animation: "float 8s ease-in-out infinite",
            }}
          />
          <div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-[80px]"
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
              className="relative inline-block"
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
              <p className="text-4xl md:text-5xl font-bold text-neon-gold font-sans neon-glow-gold">
                400+
              </p>
              <p className="text-[11px] tracking-widest uppercase text-muted mt-2 font-sans">
                Capacity
              </p>
            </div>
            <div className="w-px h-12 bg-neon-gold/20 hidden md:block" />
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-neon-magenta font-sans neon-glow-magenta">
                7
              </p>
              <p className="text-[11px] tracking-widest uppercase text-muted mt-2 font-sans">
                Nights
              </p>
            </div>
            <div className="w-px h-12 bg-neon-gold/20 hidden md:block" />
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-neon-cyan font-sans neon-glow-cyan">
                100%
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
            sub: "Wednesday to Sunday",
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
            value: "+639 566 186 896",
            sub: "Contact us",
            accent: "neon-magenta",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="px-8 md:px-10 py-8 border-b md:border-b-0 md:border-r border-neon-gold/10 last:border-r-0 last:border-b-0 group hover:bg-neon-gold/5 transition-colors"
          >
            <p
              className={`text-[11px] tracking-[3px] uppercase mb-2 font-sans font-medium ${
                item.accent === "neon-gold"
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

              <button className="group relative border-2 border-neon-gold text-neon-gold px-8 py-4 text-[12px] tracking-widest uppercase font-sans font-bold overflow-hidden transition-all hover:text-background">
                <span className="relative z-10">View all packages</span>
                <div className="absolute inset-0 bg-neon-gold transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              </button>
            </div>

            {/* VIP Visual */}
            <div className="relative">
              <div
                className="aspect-4/5 bg-card border border-neon-gold/20 relative overflow-hidden"
                style={{
                  boxShadow: "0 0 60px rgba(241,201,50,0.1)",
                }}
              >
                <Image
                  src="https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/drinks-menu-1.jpg"
                  alt="Bottle Packages Menu"
                  fill
                  className="object-cover object-top group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />

                {/* Gold corner accents */}
                <div className="absolute top-0 left-0 w-16 h-px bg-neon-gold" />
                <div className="absolute top-0 left-0 h-16 w-px bg-neon-gold" />
                <div className="absolute bottom-0 right-0 w-16 h-px bg-neon-gold" />
                <div className="absolute bottom-0 right-0 h-16 w-px bg-neon-gold" />

                {/* Content overlay */}
                <div className="absolute inset-0 flex items-end p-8">
                  <div>
                    <p className="text-[10px] tracking-[4px] text-neon-gold uppercase font-sans mb-2">
                      Packages starting from
                    </p>
                    <p className="text-4xl font-bold text-white font-sans">
                      ₱5,199
                    </p>
                    <p className="text-sm text-muted mt-1">
                      bottle + mixers + food inclusions
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div
                className="absolute -top-4 -right-4 bg-neon-gold text-background px-6 py-3 font-sans font-bold text-sm"
                style={{
                  boxShadow: "0 0 30px rgba(241,201,50,0.4)",
                }}
              >
                6 PACKAGES
              </div>
            </div>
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
                  className={`w-14 h-14 rounded-full mb-8 flex items-center justify-center ${
                    card.icon === "magenta"
                      ? "bg-neon-magenta/10 border border-neon-magenta/40"
                      : card.icon === "gold"
                        ? "bg-neon-gold/10 border border-neon-gold/40"
                        : "bg-neon-cyan/10 border border-neon-cyan/40"
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full ${
                      card.icon === "magenta"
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
            Upcoming events
          </h2>
          <p className="text-muted text-sm md:text-lg leading-relaxed max-w-xl mb-14">
            Our events sell out fast. Get on the list early and secure your spot
            for the hottest nights in Poblacion.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                date: "Fri, Apr 15",
                name: "NeonChella",
                detail: "DJ EJ",
                time: "Doors 8PM",
                tag: "Resident DJ",
                tagColor:
                  "bg-neon-magenta/15 text-neon-magenta border-neon-magenta/40",
              },
            ].map((event) => (
              <div
                key={event.name}
                className="bg-card/80 backdrop-blur-sm border border-neon-gold/10 p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-neon-gold/30 transition-all group"
              >
                <div>
                  <p className="text-[11px] tracking-[3px] text-neon-gold uppercase mb-2 font-sans font-medium">
                    {event.date}
                  </p>
                  <h4 className="text-xl font-bold text-white mb-2 font-sans group-hover:text-neon-gold transition-colors">
                    {event.name}
                  </h4>
                  <p className="text-[13px] text-muted mb-1">{event.detail}</p>
                  <p className="text-[12px] text-muted-foreground">
                    {event.time}
                  </p>
                </div>
                <span
                  className={`text-[10px] tracking-widest px-5 py-2 uppercase border font-sans font-medium whitespace-nowrap ${event.tagColor}`}
                >
                  {event.tag}
                </span>
              </div>
            ))}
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
                src="https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/dance-floor.jpg"
                alt="Dance Floor"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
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
        </div>
      </section>

      {/* Dress Code & House Rules */}
      <section className="px-6 md:px-10 py-24 border-b border-neon-gold/10 relative overflow-hidden bg-card/30">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-neon-gold" />
            <p className="text-[11px] tracking-[5px] text-neon-gold uppercase font-sans font-semibold">
              Before you arrive
            </p>
            <div className="w-8 h-px bg-neon-gold" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-10 font-sans">
            Dress to impress
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-card/60 border border-neon-gold/20 p-8">
              <h3 className="text-lg font-semibold text-neon-gold mb-4 font-sans">
                What to wear
              </h3>
              <ul className="space-y-3 text-[14px] text-muted">
                <li className="flex items-start gap-3">
                  <span className="text-neon-gold mt-1">✓</span>
                  <span>Smart casual to dressy — look sharp</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-neon-gold mt-1">✓</span>
                  <span>Collared shirts, blazers, stylish tops</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-neon-gold mt-1">✓</span>
                  <span>Heels, clean sneakers, dress shoes</span>
                </li>
              </ul>
            </div>

            <div className="bg-card/60 border border-neon-magenta/20 p-8">
              <h3 className="text-lg font-semibold text-neon-magenta mb-4 font-sans">
                Leave at home
              </h3>
              <ul className="space-y-3 text-[14px] text-muted">
                <li className="flex items-start gap-3">
                  <span className="text-neon-magenta mt-1">✗</span>
                  <span>Flip-flops, sandals, sportswear</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-neon-magenta mt-1">✗</span>
                  <span>Ripped jeans, tank tops, jerseys</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-neon-magenta mt-1">✗</span>
                  <span>Caps, beanies, or hats inside the club</span>
                </li>
              </ul>
            </div>
          </div>

          <p className="mt-8 text-[13px] text-muted-foreground">
            Management reserves the right to refuse entry. 21+ only with valid
            ID.
          </p>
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
            <button
              className="relative bg-neon-gold text-background px-12 py-5 text-[13px] tracking-widest uppercase font-bold font-sans overflow-hidden group"
              style={{
                boxShadow: "0 0 40px rgba(241,201,50,0.3)",
              }}
            >
              <span className="relative z-10">Reserve a table</span>
              <div className="absolute inset-0 bg-gradient-to-r from-neon-orange to-neon-magenta opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button className="border-2 border-neon-gold/50 text-neon-gold px-12 py-5 text-[13px] tracking-widest uppercase hover:bg-neon-gold/10 hover:border-neon-gold transition-all font-sans font-medium">
              Contact us
            </button>
          </div>

          {/* Contact info */}
          <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 text-[13px] text-muted">
            <a
              href="tel:+639566186896"
              className="hover:text-neon-gold transition-colors"
            >
              +63 956 618 6896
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
      <footer className="px-6 md:px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-neon-gold/20 bg-card/30">
        <div className="flex items-center gap-4">
          <div className="relative w-10 h-10">
            <Image
              src="/images/logo-gold.png"
              alt="Neon Nights Logo"
              fill
              className="object-contain"
              style={{
                filter:
                  "brightness(0) saturate(100%) invert(74%) sepia(58%) saturate(600%) hue-rotate(5deg) brightness(95%)",
              }}
            />
          </div>
          <p className="text-[12px] text-muted-foreground">
            © 2024 Neon Nights. All rights reserved.
          </p>
        </div>
        <div className="flex gap-8">
          {[
            {
              name: "Instagram",
              link: "https://www.instagram.com/neonnightsbarclub",
            },
            {
              name: "Facebook",
              link: "https://www.facebook.com/neonnightsbarclub",
            },
            {
              name: "Tiktok",
              link: "https://www.tiktok.com/@neonnightsbarclub",
            },
          ].map((s) => (
            <a
              key={s.name}
              href={s.link}
              className="text-[11px] tracking-widest uppercase text-muted hover:text-neon-gold transition-colors font-sans"
            >
              {s.name}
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
            transform: scale(1.2);
          }
        }
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-20px) scale(1.05);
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
      `}</style>

      {/* Chat/Support Button - Fixed Bottom Right */}
      {/* TODO: Connect to chat functionality */}
      <button
        onClick={() => {
          // Future: Open chat widget
          window.open("https://wa.me/message/6BZOPGTKH55YA1");
        }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center group transition-all duration-300 hover:scale-110"
        style={{
          background: "linear-gradient(135deg, #f1c932 0%, #bf03fb 100%)",
          boxShadow:
            "0 0 20px rgba(241,201,50,0.3), 0 0 40px rgba(191,3,251,0.2)",
        }}
        aria-label="Chat with us"
      >
        {/* Chat Icon */}
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          className="text-background"
        >
          <path
            d="M21 11.5C21 16.75 16.75 21 11.5 21C10.15 21 8.85 20.75 7.7 20.25L3 21L3.75 16.3C3.25 15.15 3 13.85 3 12.5C3 7.25 7.25 3 12.5 3C17.75 3 21 6.25 21 11.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="currentColor"
          />
          <path
            d="M8 10.5H16M8 14H13"
            stroke="var(--neon-gold)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        {/* Hover tooltip */}
        <span className="absolute right-full mr-3 px-3 py-2 bg-card text-foreground text-xs font-sans rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-neon-gold/20">
          Chat with us
        </span>
      </button>
    </main>
  );
}
