export default function Home() {
  return (
    <main className="bg-[#0a0a0f] text-[#e8e8f0] min-h-screen font-sans">
      {/* Nav */}
      <nav className="flex items-center justify-between px-10 py-5 border-b border-purple-900/30">
        <span className="text-[#d580ff] text-lg font-medium tracking-[3px] uppercase">
          Neon Nights
        </span>
        <ul className="hidden md:flex gap-8 list-none">
          {["About", "Events", "Gallery", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="text-[13px] text-[#a0a0b8] uppercase tracking-widest hover:text-[#d580ff] transition-colors"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
        <button className="border border-[#d580ff] text-[#d580ff] px-5 py-2 text-[11px] tracking-widest uppercase hover:bg-purple-500/10 transition-colors">
          Reserve a table
        </button>
      </nav>

      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center min-h-[560px] px-6 py-24 border-b border-purple-900/20 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0f]" />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-purple-700/8 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute w-[220px] h-[220px] rounded-full bg-pink-600/6 top-1/3 left-1/3" />
        <div className="relative z-10 max-w-2xl">
          <p className="text-[11px] tracking-[5px] text-[#d580ff] uppercase mb-6">
            Est. 2018 — Makati City
          </p>
          <h1 className="text-5xl md:text-6xl font-medium text-white leading-tight tracking-tight mb-5">
            Where the night <br />
            <span className="text-[#d580ff]">comes alive</span>
          </h1>
          <p className="text-[#7878a0] text-base leading-relaxed mb-10 max-w-md mx-auto">
            Premium bar and club experience in the heart of the city. Live
            music, world-class DJs, and an atmosphere unlike any other.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="bg-[#d580ff] text-[#0a0a0f] px-7 py-3 text-[11px] tracking-widest uppercase font-medium hover:bg-purple-400 transition-colors">
              Book a table
            </button>
            <button className="border border-[#d580ff]/60 text-[#d580ff] px-7 py-3 text-[11px] tracking-widest uppercase hover:bg-purple-500/10 transition-colors">
              View events
            </button>
          </div>
        </div>
      </section>

      {/* Info bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-purple-900/20">
        {[
          {
            label: "Open hours",
            value: "8PM — 4AM",
            sub: "Wednesday to Sunday",
          },
          {
            label: "Location",
            value: "Makati City",
            sub: "P. Burgos St., Makati City",
          },
          {
            label: "Reservations",
            value: "+63 912 345 6789",
            sub: "Or book online",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="px-10 py-8 border-r border-purple-900/20 last:border-r-0"
          >
            <p className="text-[11px] tracking-[3px] uppercase text-[#505070] mb-2">
              {item.label}
            </p>
            <p className="text-base font-medium text-[#d0d0e8]">{item.value}</p>
            <p className="text-[12px] text-[#505070] mt-1">{item.sub}</p>
          </div>
        ))}
      </div>

      {/* Experience */}
      <section id="about" className="px-10 py-16 border-b border-purple-900/20">
        <div className="w-10 h-px bg-[#d580ff] mb-4" />
        <p className="text-[11px] tracking-[4px] text-[#d580ff] uppercase mb-3">
          The experience
        </p>
        <h2 className="text-3xl font-medium text-white mb-3">
          More than just a night out
        </h2>
        <p className="text-[#7878a0] text-sm leading-relaxed max-w-lg mb-10">
          Neon Nights is designed for those who seek more — premium cocktails,
          immersive sound, and an energy you won't find anywhere else.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-purple-900/20">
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
              <div className="w-9 h-9 rounded-full bg-purple-500/10 border border-purple-500/30 mb-5" />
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
      <section
        id="events"
        className="px-10 py-16 border-b border-purple-900/20"
      >
        <div className="w-10 h-px bg-[#d580ff] mb-4" />
        <p className="text-[11px] tracking-[4px] text-[#d580ff] uppercase mb-3">
          Upcoming
        </p>
        <h2 className="text-3xl font-medium text-white mb-3">
          Events this month
        </h2>
        <p className="text-[#7878a0] text-sm leading-relaxed max-w-lg mb-10">
          Check what's on and secure your spot early — our events sell out fast.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-purple-900/20">
          {[
            {
              date: "Fri, Apr 18",
              name: "Bass & Neon",
              detail: "DJ Kristoff · Doors open 9PM",
              tag: "Live DJ",
              tagColor: "bg-pink-500/10 text-pink-400 border-pink-500/30",
            },
            {
              date: "Sat, Apr 19",
              name: "R&B Saturdays",
              detail: "Live Band · Doors open 8PM",
              tag: "Live band",
              tagColor: "bg-purple-500/10 text-[#d580ff] border-purple-500/25",
            },
            {
              date: "Thu, Apr 24",
              name: "Purple Rain Night",
              detail: "DJ Luna & guests · 10PM start",
              tag: "Live DJ",
              tagColor: "bg-purple-500/10 text-[#d580ff] border-purple-500/25",
            },
            {
              date: "Sat, Apr 26",
              name: "Anniversary Night",
              detail: "Special showcase · All-night event",
              tag: "Special",
              tagColor: "bg-amber-500/10 text-amber-400 border-amber-500/25",
            },
          ].map((event) => (
            <div
              key={event.name}
              className="bg-[#0e0e18] px-8 py-7 flex items-center justify-between"
            >
              <div>
                <p className="text-[11px] tracking-[2px] text-[#d580ff] uppercase mb-1">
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

      {/* Gallery placeholder */}
      <section
        id="gallery"
        className="px-10 py-16 border-b border-purple-900/20"
      >
        <div className="w-10 h-px bg-[#d580ff] mb-4" />
        <p className="text-[11px] tracking-[4px] text-[#d580ff] uppercase mb-3">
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
          className="grid gap-px bg-purple-900/20"
          style={{ gridTemplateColumns: "2fr 1fr 1fr", height: "280px" }}
        >
          {[
            { label: "Main floor", bg: "bg-[#110d1a]" },
            { label: "The bar", bg: "bg-[#0d1118]" },
            { label: "VIP lounge", bg: "bg-[#130a18]" },
          ].map((item) => (
            <div
              key={item.label}
              className={`${item.bg} flex items-center justify-center`}
            >
              <span className="text-[11px] tracking-[2px] text-purple-500/30 uppercase">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-10 py-7 flex items-center justify-between border-t border-purple-900/20">
        <p className="text-[12px] text-[#404058]">
          © 2024 Neon Nights Bar Club. All rights reserved.
        </p>
        <div className="flex gap-6">
          {["Instagram", "Facebook", "TikTok"].map((s) => (
            <a
              key={s}
              href="#"
              className="text-[11px] tracking-widest uppercase text-[#505070] hover:text-[#d580ff] transition-colors"
            >
              {s}
            </a>
          ))}
        </div>
      </footer>
    </main>
  );
}
