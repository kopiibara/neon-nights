"use client";

import Image from "next/image";
import LightPillar from "@/components/LightPillar";

export default function Home() {
  return (
    <main className="bg-[#0a0a0f] text-[#e8e8f0] min-h-screen font-sans">
      {/* Nav */}
      <nav className="flex items-center justify-between px-10 py-5 border-b border-amber-900/30">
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
                className="text-[13px] text-[#a0a0b8] uppercase tracking-widest hover:text-[#f1c932] transition-colors"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
        <button className="border border-[#f1c932]/50 text-[#f1c932] px-5 py-2 text-[11px] tracking-widest uppercase hover:bg-[#f1c932]/10 transition-colors">
          Reserve a table
        </button>
      </nav>

      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center min-h-[80vh] px-6 py-24 border-b border-[#f1c932]/10 overflow-hidden">
        {/* Dark base */}
        <div className="absolute inset-0 bg-[#0a0a0f]" />

        {/* Subtle electric blue/purple ambient glow — brand accent */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 15% 80%, rgba(56,19,243,0.07) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 85% 20%, rgba(191,3,251,0.05) 0%, transparent 70%)",
          }}
        />

        {/* LightPillar background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        >
          <LightPillar
            topColor="#F97316"
            bottomColor="#f1c932"
            intensity={1}
            rotationSpeed={0.3}
            glowAmount={0.002}
            pillarWidth={3}
            pillarHeight={0.4}
            noiseIntensity={0.5}
            pillarRotation={25}
            interactive={false}
            mixBlendMode="screen"
            quality="high"
          />
        </div>

        {/* Hero content */}
        <div className="relative z-10 max-w-2xl">
          <p className="text-[11px] tracking-[5px] text-[#f1c932] uppercase mb-6">
            Poblacion, Makati City
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight tracking-tight mb-5">
            Where the night <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f1c932] via-yellow-400 to-amber-500">
              comes alive
            </span>
          </h1>
          <p className="text-[#7878a0] text-base leading-relaxed mb-10 max-w-md mx-auto">
            Bold. Electric. Exclusive. Neon Nights is Poblacion&apos;s premier
            nightlife destination — live DJs, craft cocktails, and an energy you
            have to feel to believe.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-gradient-to-r from-[#f1c932] to-amber-500 text-[#0a0a0f] px-8 py-3.5 text-[11px] tracking-widest uppercase font-bold hover:from-yellow-300 hover:to-[#f1c932] transition-colors">
              Book a table
            </button>
            <button className="border border-[#f1c932]/50 text-[#f1c932] px-8 py-3.5 text-[11px] tracking-widest uppercase hover:bg-[#f1c932]/10 transition-colors">
              View events
            </button>
          </div>

          {/* Scroll nudge */}
          <div className="mt-16 flex flex-col items-center gap-2 opacity-30">
            <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#f1c932]" />
            <p className="text-[10px] tracking-[4px] uppercase text-[#f1c932]">
              Scroll
            </p>
          </div>
        </div>
      </section>

      {/* Info bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-amber-900/20">
        {[
          {
            label: "Open hours",
            value: "8PM — 6AM",
            sub: "Wednesday to Sunday",
          },
          {
            label: "Location",
            value: "Poblacion, Makati",
            sub: "2nd Floor, 5021 P. Burgos St.",
          },
          {
            label: "Reservations",
            value: "+63 912 345 6789",
            sub: "Or book online",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="px-10 py-8 border-r border-amber-900/20 last:border-r-0"
          >
            <p className="text-[11px] tracking-[3px] uppercase text-[#f1c932]/40 mb-2">
              {item.label}
            </p>
            <p className="text-base font-medium text-[#d0d0e8]">{item.value}</p>
            <p className="text-[12px] text-[#505070] mt-1">{item.sub}</p>
          </div>
        ))}
      </div>

      {/* Experience */}
      <section id="about" className="px-10 py-16 border-b border-amber-900/20">
        <div className="w-10 h-px bg-gradient-to-r from-[#f1c932] to-yellow-500 mb-4" />
        <p className="text-[11px] tracking-[4px] text-[#f1c932] uppercase mb-3">
          The experience
        </p>
        <h2 className="text-3xl font-medium text-white mb-3">
          More than just a night out
        </h2>
        <p className="text-[#7878a0] text-sm leading-relaxed max-w-lg mb-10">
          Neon Nights is designed for those who seek more — premium cocktails,
          immersive sound, and an energy you won&apos;t find anywhere else.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-amber-900/20">
          {[
            {
              title: "Live performances",
              desc: "Top local and international DJs spin every weekend. Live bands every Thursday.",
            },
            {
              title: "Private events",
              desc: "Exclusive VIP rooms and full venue hire available for corporate and private events.",
            },
            {
              title: "Craft cocktails",
              desc: "Signature drinks crafted by our expert mixologists. Full premium spirits bar.",
            },
          ].map((card) => (
            <div key={card.title} className="bg-[#0e0e18] p-8">
              <div className="w-9 h-9 rounded-full bg-[#f1c932]/10 border border-[#f1c932]/30 mb-5" />
              <h3 className="text-sm font-medium text-[#e0e0f0] mb-2">
                {card.title}
              </h3>
              <p className="text-[13px] text-[#606080] leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Events */}
      <section id="events" className="px-10 py-16 border-b border-amber-900/20">
        <div className="w-10 h-px bg-gradient-to-r from-[#f1c932] to-yellow-500 mb-4" />
        <p className="text-[11px] tracking-[4px] text-[#f1c932] uppercase mb-3">
          Upcoming
        </p>
        <h2 className="text-3xl font-medium text-white mb-3">
          Events this month
        </h2>
        <p className="text-[#7878a0] text-sm leading-relaxed max-w-lg mb-10">
          Check what&apos;s on and secure your spot early — our events sell out
          fast.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-amber-900/20">
          {[
            {
              date: "Fri, Apr 18",
              name: "Bass & Neon",
              detail: "DJ Kristoff · Doors open 9PM",
              tag: "Live DJ",
              tagColor: "bg-[#f1c932]/10 text-[#f1c932] border-[#f1c932]/30",
            },
            {
              date: "Sat, Apr 19",
              name: "R&B Saturdays",
              detail: "Live Band · Doors open 8PM",
              tag: "Live band",
              tagColor: "bg-yellow-500/10 text-yellow-400 border-yellow-500/25",
            },
            {
              date: "Thu, Apr 24",
              name: "Golden Night",
              detail: "DJ Luna & guests · 10PM start",
              tag: "Live DJ",
              tagColor: "bg-[#f1c932]/10 text-[#f1c932] border-amber-500/25",
            },
            {
              date: "Sat, Apr 26",
              name: "Anniversary Night",
              detail: "Special showcase · All-night event",
              tag: "Special",
              tagColor: "bg-yellow-600/10 text-yellow-500 border-yellow-600/25",
            },
          ].map((event) => (
            <div
              key={event.name}
              className="bg-[#0e0e18] px-8 py-7 flex items-center justify-between"
            >
              <div>
                <p className="text-[11px] tracking-[2px] text-[#f1c932] uppercase mb-1">
                  {event.date}
                </p>
                <h4 className="text-sm font-medium text-[#e0e0f0] mb-1">
                  {event.name}
                </h4>
                <p className="text-[12px] text-[#606080]">{event.detail}</p>
              </div>
              <span
                className={`text-[10px] tracking-widest px-3 py-1 uppercase border ${event.tagColor}`}
              >
                {event.tag}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section
        id="gallery"
        className="px-10 py-16 border-b border-amber-900/20"
      >
        <div className="w-10 h-px bg-gradient-to-r from-[#f1c932] to-yellow-500 mb-4" />
        <p className="text-[11px] tracking-[4px] text-[#f1c932] uppercase mb-3">
          Gallery
        </p>
        <h2 className="text-3xl font-medium text-white mb-3">
          Inside Neon Nights
        </h2>
        <p className="text-[#7878a0] text-sm leading-relaxed max-w-lg mb-6">
          A glimpse of the atmosphere, the crowd, and the energy that keeps
          people coming back.
        </p>
        <div
          className="grid gap-px bg-amber-900/20"
          style={{ gridTemplateColumns: "2fr 1fr 1fr", height: "280px" }}
        >
          {[
            { label: "Main floor", bg: "bg-[#12100a]" },
            { label: "The bar", bg: "bg-[#100e08]" },
            { label: "VIP lounge", bg: "bg-[#14100a]" },
          ].map((item) => (
            <div
              key={item.label}
              className={`${item.bg} flex items-center justify-center`}
            >
              <span className="text-[11px] tracking-[2px] text-[#f1c932]/20 uppercase">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-10 py-7 flex items-center justify-between border-t border-amber-900/20">
        <p className="text-[12px] text-[#404058]">
          © 2024 Neon Nights Bar Club. All rights reserved.
        </p>
        <div className="flex gap-6">
          {["Instagram", "Facebook", "TikTok"].map((s) => (
            <a
              key={s}
              href="#"
              className="text-[11px] tracking-widest uppercase text-[#505070] hover:text-[#f1c932] transition-colors"
            >
              {s}
            </a>
          ))}
        </div>
      </footer>
    </main>
  );
}
