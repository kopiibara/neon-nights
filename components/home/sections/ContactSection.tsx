import { reservationFormUrl, whatsappUrl } from "../home-content";

export default function ContactSection() {
  return (
    <>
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
          <a
            href={reservationFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-block overflow-hidden bg-neon-gold px-12 py-5 font-sans text-[13px] font-bold uppercase tracking-widest text-background"
            style={{
              boxShadow: "0 0 40px rgba(241,201,50,0.3)",
            }}
          >
            <span className="relative z-10">Reserve a table</span>
            <div className="absolute inset-0 bg-gradient-to-r from-neon-orange to-neon-magenta opacity-0 transition-opacity group-hover:opacity-100" />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-neon-gold/50 text-neon-gold px-12 py-5 text-[13px] tracking-widest uppercase hover:bg-neon-gold/10 hover:border-neon-gold transition-all font-sans font-medium"
          >
            Contact us
          </a>
        </div>

        {/* Contact info */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 text-[13px] text-muted">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neon-gold transition-colors"
          >
            +639 566 186 896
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
    </>
  );
}
