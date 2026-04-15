"use client";

import Image from "next/image";
import LightPillar from "@/components/LightPillar";

export default function Home() {
  return (
    <main className="bg-background text-foreground min-h-screen font-body">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 md:px-10 py-5 border-b border-neon-gold/20 backdrop-blur-sm relative z-50">
        <div className="flex items-center gap-3">
          <div className="relative w-14 h-14">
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
        </div>
        <ul className="hidden md:flex gap-8 list-none">
          {["About", "Events", "Gallery", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="text-[13px] text-muted uppercase tracking-widest hover:text-neon-gold transition-colors font-sans"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
        <button className="border border-neon-gold/50 text-neon-gold px-5 py-2 text-[11px] tracking-widest uppercase hover:bg-neon-gold/10 hover:border-neon-gold transition-all neon-border-gold font-sans font-semibold">
          Reserve a table
        </button>
      </nav>

      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center min-h-[90vh] px-6 py-24 border-b border-neon-gold/10 overflow-hidden">
        {/* Dark base with cosmic gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 100%, #1d017a 0%, transparent 50%), radial-gradient(ellipse 100% 100% at 50% 50%, #050510 0%, #050510 100%)",
          }}
        />

        {/* Neon ambient glows */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 50% 40% at 20% 80%, rgba(191,3,251,0.12) 0%, transparent 60%), radial-gradient(ellipse 40% 35% at 80% 20%, rgba(13,242,197,0.08) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 50% 50%, rgba(56,19,243,0.06) 0%, transparent 70%)",
          }}
        />

        {/* Animated laser lines */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute w-px h-[200%] bg-gradient-to-b from-transparent via-neon-magenta/30 to-transparent"
            style={{
              left: "15%",
              top: "-50%",
              transform: "rotate(15deg)",
              animation: "pulse 3s ease-in-out infinite",
            }}
          />
          <div
            className="absolute w-px h-[200%] bg-gradient-to-b from-transparent via-neon-cyan/20 to-transparent"
            style={{
              right: "20%",
              top: "-50%",
              transform: "rotate(-10deg)",
              animation: "pulse 4s ease-in-out infinite 1s",
            }}
          />
          <div
            className="absolute w-px h-[200%] bg-gradient-to-b from-transparent via-neon-gold/25 to-transparent"
            style={{
              left: "40%",
              top: "-50%",
              transform: "rotate(5deg)",
              animation: "pulse 3.5s ease-in-out infinite 0.5s",
            }}
          />
        </div>

        {/* LightPillar background - enhanced with brand colors */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        >
          <LightPillar
            topColor="#bf03fb"
            bottomColor="#f1c932"
            intensity={1.2}
            rotationSpeed={0.25}
            glowAmount={0.003}
            pillarWidth={3.5}
            pillarHeight={0.35}
            noiseIntensity={0.4}
            pillarRotation={20}
            interactive={false}
            mixBlendMode="screen"
            quality="high"
          />
        </div>

        {/* Hero content */}
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-neon-gold" />
            <p className="text-[11px] tracking-[6px] text-neon-gold uppercase font-sans font-semibold">
              Poblacion, Makati City
            </p>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-neon-gold" />
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-tight mb-6 font-sans">
            Where the night <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-gold via-neon-orange to-neon-magenta neon-glow-gold">
              comes alive
            </span>
          </h1>
          <p className="text-muted text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto">
            Bold. Electric. Exclusive. Neon Nights is Poblacion&apos;s premier
            nightlife destination — live DJs, craft cocktails, and an energy you
            have to feel to believe.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="relative bg-gradient-to-r from-neon-gold to-neon-orange text-background px-8 py-4 text-[12px] tracking-widest uppercase font-bold hover:from-neon-orange hover:to-neon-gold transition-all font-sans group overflow-hidden">
              <span className="relative z-10">Book a table</span>
              <div className="absolute inset-0 bg-gradient-to-r from-neon-magenta to-neon-gold opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button className="border border-neon-cyan/50 text-neon-cyan px-8 py-4 text-[12px] tracking-widest uppercase hover:bg-neon-cyan/10 hover:border-neon-cyan transition-all font-sans font-medium">
              View events
            </button>
          </div>

          {/* Scroll nudge */}
          <div className="mt-20 flex flex-col items-center gap-2">
            <div className="w-px h-12 bg-gradient-to-b from-transparent via-neon-gold to-neon-magenta animate-pulse" />
            <p className="text-[10px] tracking-[4px] uppercase text-neon-gold/60 font-sans">
              Scroll
            </p>
          </div>
        </div>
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
            value: "+63 912 345 6789",
            sub: "Or book online",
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

      {/* Experience */}
      <section
        id="about"
        className="px-6 md:px-10 py-20 border-b border-neon-gold/10 relative overflow-hidden"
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
          <div className="w-16 h-px bg-gradient-to-r from-neon-magenta via-neon-gold to-neon-cyan mb-6" />
          <p className="text-[11px] tracking-[5px] text-neon-magenta uppercase mb-3 font-sans font-semibold">
            The experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-sans">
            More than just a night out
          </h2>
          <p className="text-muted text-sm md:text-base leading-relaxed max-w-lg mb-12">
            Neon Nights is designed for those who seek more — premium cocktails,
            immersive sound, and an energy you won&apos;t find anywhere else.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: "Live performances",
                desc: "Top local and international DJs spin every weekend. Live bands every Thursday.",
                icon: "magenta",
                accent: "border-neon-magenta/30 hover:border-neon-magenta/60",
              },
              {
                title: "Private events",
                desc: "Exclusive VIP rooms and full venue hire available for corporate and private events.",
                icon: "gold",
                accent: "border-neon-gold/30 hover:border-neon-gold/60",
              },
              {
                title: "Craft cocktails",
                desc: "Signature drinks crafted by our expert mixologists. Full premium spirits bar.",
                icon: "cyan",
                accent: "border-neon-cyan/30 hover:border-neon-cyan/60",
              },
            ].map((card) => (
              <div
                key={card.title}
                className={`bg-card/80 backdrop-blur-sm p-8 border ${card.accent} transition-all group hover:bg-card`}
              >
                <div
                  className={`w-12 h-12 rounded-full mb-6 flex items-center justify-center ${
                    card.icon === "magenta"
                      ? "bg-neon-magenta/10 border border-neon-magenta/40"
                      : card.icon === "gold"
                        ? "bg-neon-gold/10 border border-neon-gold/40"
                        : "bg-neon-cyan/10 border border-neon-cyan/40"
                  }`}
                >
                  <div
                    className={`w-3 h-3 rounded-full ${
                      card.icon === "magenta"
                        ? "bg-neon-magenta"
                        : card.icon === "gold"
                          ? "bg-neon-gold"
                          : "bg-neon-cyan"
                    }`}
                    style={{
                      boxShadow:
                        card.icon === "magenta"
                          ? "0 0 15px rgba(191,3,251,0.6)"
                          : card.icon === "gold"
                            ? "0 0 15px rgba(241,201,50,0.6)"
                            : "0 0 15px rgba(13,242,197,0.6)",
                    }}
                  />
                </div>
                <h3 className="text-base font-semibold text-white mb-3 font-sans">
                  {card.title}
                </h3>
                <p className="text-[13px] text-muted leading-relaxed">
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
        className="px-6 md:px-10 py-20 border-b border-neon-gold/10 relative overflow-hidden"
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
          <div className="w-16 h-px bg-gradient-to-r from-neon-gold via-neon-orange to-neon-magenta mb-6" />
          <p className="text-[11px] tracking-[5px] text-neon-gold uppercase mb-3 font-sans font-semibold">
            Upcoming
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-sans">
            Events this month
          </h2>
          <p className="text-muted text-sm md:text-base leading-relaxed max-w-lg mb-12">
            Check what&apos;s on and secure your spot early — our events sell
            out fast.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                date: "Fri, Apr 18",
                name: "Neon Fridays",
                detail: "DJ Kristoff · Doors open 9PM",
                tag: "Live DJ",
                tagColor:
                  "bg-neon-magenta/15 text-neon-magenta border-neon-magenta/40",
              },
              {
                date: "Sat, Apr 19",
                name: "Electric Saturdays",
                detail: "Live Band · Doors open 8PM",
                tag: "Live band",
                tagColor:
                  "bg-neon-cyan/15 text-neon-cyan border-neon-cyan/40",
              },
              {
                date: "Thu, Apr 24",
                name: "Midnight Heat",
                detail: "DJ Luna & guests · 10PM start",
                tag: "Live DJ",
                tagColor:
                  "bg-neon-orange/15 text-neon-orange border-neon-orange/40",
              },
              {
                date: "Sat, Apr 26",
                name: "Glow Party",
                detail: "Special showcase · All-night event",
                tag: "Special",
                tagColor:
                  "bg-neon-gold/15 text-neon-gold border-neon-gold/40",
              },
            ].map((event) => (
              <div
                key={event.name}
                className="bg-card/80 backdrop-blur-sm border border-neon-gold/10 px-8 py-7 flex items-center justify-between hover:border-neon-gold/30 transition-all group"
              >
                <div>
                  <p className="text-[11px] tracking-[3px] text-neon-gold uppercase mb-1 font-sans font-medium">
                    {event.date}
                  </p>
                  <h4 className="text-base font-semibold text-white mb-1 font-sans group-hover:text-neon-gold transition-colors">
                    {event.name}
                  </h4>
                  <p className="text-[12px] text-muted">{event.detail}</p>
                </div>
                <span
                  className={`text-[10px] tracking-widest px-4 py-1.5 uppercase border font-sans font-medium ${event.tagColor}`}
                >
                  {event.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section
        id="gallery"
        className="px-6 md:px-10 py-20 border-b border-neon-gold/10 relative overflow-hidden"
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
          <div className="w-16 h-px bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-magenta mb-6" />
          <p className="text-[11px] tracking-[5px] text-neon-cyan uppercase mb-3 font-sans font-semibold">
            Gallery
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-sans">
            Inside Neon Nights
          </h2>
          <p className="text-muted text-sm md:text-base leading-relaxed max-w-lg mb-8">
            A glimpse of the atmosphere, the crowd, and the energy that keeps
            people coming back.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4" style={{ minHeight: "320px" }}>
            {[
              {
                label: "Main floor",
                accent: "neon-magenta",
                gradient: "from-neon-magenta/20 to-transparent",
              },
              {
                label: "The bar",
                accent: "neon-gold",
                gradient: "from-neon-gold/20 to-transparent",
              },
              {
                label: "VIP lounge",
                accent: "neon-cyan",
                gradient: "from-neon-cyan/20 to-transparent",
              },
            ].map((item) => (
              <div
                key={item.label}
                className={`relative bg-card border border-${item.accent}/20 hover:border-${item.accent}/50 flex items-end justify-start p-6 transition-all group cursor-pointer overflow-hidden min-h-[200px] md:min-h-full`}
              >
                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity`}
                />
                {/* Neon corner accents */}
                <div
                  className={`absolute top-0 left-0 w-8 h-px bg-${item.accent}/40 group-hover:bg-${item.accent} transition-colors`}
                />
                <div
                  className={`absolute top-0 left-0 h-8 w-px bg-${item.accent}/40 group-hover:bg-${item.accent} transition-colors`}
                />
                <div
                  className={`absolute bottom-0 right-0 w-8 h-px bg-${item.accent}/40 group-hover:bg-${item.accent} transition-colors`}
                />
                <div
                  className={`absolute bottom-0 right-0 h-8 w-px bg-${item.accent}/40 group-hover:bg-${item.accent} transition-colors`}
                />
                <span
                  className={`relative z-10 text-[12px] tracking-[3px] text-${item.accent}/60 group-hover:text-${item.accent} uppercase font-sans font-medium transition-colors`}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-10 py-24 relative overflow-hidden">
        {/* Background effects */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(241,201,50,0.08) 0%, transparent 50%), radial-gradient(ellipse 60% 60% at 30% 70%, rgba(191,3,251,0.06) 0%, transparent 50%)",
          }}
        />

        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-sans">
            Ready to experience{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-gold to-neon-magenta">
              the night?
            </span>
          </h2>
          <p className="text-muted text-base md:text-lg leading-relaxed mb-10">
            Reserve your table now and join the most electric nightlife
            experience in Poblacion.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="relative bg-gradient-to-r from-neon-gold to-neon-orange text-background px-10 py-4 text-[12px] tracking-widest uppercase font-bold hover:from-neon-magenta hover:to-neon-gold transition-all font-sans overflow-hidden group">
              <span className="relative z-10">Reserve now</span>
            </button>
            <button className="border border-neon-gold/50 text-neon-gold px-10 py-4 text-[12px] tracking-widest uppercase hover:bg-neon-gold/10 transition-all font-sans font-medium">
              Contact us
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-neon-gold/20 bg-card/30">
        <p className="text-[12px] text-muted-foreground">
          © 2024 Neon Nights Bar Club. All rights reserved.
        </p>
        <div className="flex gap-6">
          {["Instagram", "Facebook", "TikTok"].map((s) => (
            <a
              key={s}
              href="#"
              className="text-[11px] tracking-widest uppercase text-muted hover:text-neon-gold transition-colors font-sans"
            >
              {s}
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
      `}</style>
    </main>
  );
}
