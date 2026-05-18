export default function AboutSection() {
  return (
    <>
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
                className={`w-14 h-14 rounded-full mb-8 flex items-center justify-center ${card.icon === "magenta"
                  ? "bg-neon-magenta/10 border border-neon-magenta/40"
                  : card.icon === "gold"
                    ? "bg-neon-gold/10 border border-neon-gold/40"
                    : "bg-neon-cyan/10 border border-neon-cyan/40"
                  }`}
              >
                <div
                  className={`w-4 h-4 rounded-full ${card.icon === "magenta"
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
    </>
  );
}
