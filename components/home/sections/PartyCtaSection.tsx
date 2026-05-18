"use client";

import { reservationFormUrl, whatsappUrl } from "../home-content";

export default function PartyCtaSection() {
  return (
    <>
    <section
      id="make-your-move"
      className="relative min-h-[90vh] py-20 px-6 overflow-hidden flex"
    >
      {/* Party background base */}
      <div className="absolute inset-0" style={{ background: "#07071a" }} />

      {/* Animated party orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="party-orb party-orb-a absolute w-[500px] h-[500px] rounded-full"
          style={{
            left: "-10%",
            top: "-20%",
            background:
              "radial-gradient(circle, rgba(191,3,251,0.25) 0%, transparent 60%)",
            filter: "blur(60px)",
            animation: "party-orb-a 2s ease-in-out infinite",
          }}
        />
        <div
          className="party-orb party-orb-b absolute w-[400px] h-[400px] rounded-full"
          style={{
            right: "-5%",
            top: "-10%",
            background:
              "radial-gradient(circle, rgba(0,242,197,0.2) 0%, transparent 60%)",
            filter: "blur(50px)",
            animation: "party-orb-b 1.7s ease-in-out infinite 0.4s",
          }}
        />
        <div
          className="party-orb party-orb-c absolute w-[600px] h-[600px] rounded-full"
          style={{
            left: "30%",
            bottom: "-30%",
            background:
              "radial-gradient(circle, rgba(241,201,50,0.18) 0%, transparent 60%)",
            filter: "blur(70px)",
            animation: "party-orb-c 2.3s ease-in-out infinite 0.8s",
          }}
        />
        <div
          className="party-orb party-orb-d absolute w-[350px] h-[350px] rounded-full"
          style={{
            right: "20%",
            bottom: "-5%",
            background:
              "radial-gradient(circle, rgba(255,84,0,0.22) 0%, transparent 60%)",
            filter: "blur(45px)",
            animation: "party-orb-a 1.9s ease-in-out infinite 1.2s",
          }}
        />

        {/* Dot grid overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />

        {/* Scanline shimmer */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.015) 3px, rgba(255,255,255,0.015) 4px)",
          }}
        />
      </div>

      {/* Top border neon line */}
      <div
        className="border-chase-line absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #bf03fb, #f1c932, #0df2c5, #ff5400, transparent)",
          animation: "border-chase 2s linear infinite",
        }}
      />
      <div
        className="border-chase-line border-chase-line-rev absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #ff5400, #0df2c5, #f1c932, #bf03fb, transparent)",
          animation: "border-chase 2s linear infinite reverse",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col justify-center flex-1">
        <p
          className="text-[10px] tracking-[6px] uppercase font-semibold mb-3"
          style={{
            fontFamily: "var(--font-poppins), sans-serif",
            color: "#0df2c5",
            textShadow: "0 0 15px rgba(0,242,197,0.6)",
          }}
        >
          Make your move
        </p>
        <h2
          className="text-3xl md:text-5xl font-black mb-3"
          style={{
            fontFamily: "var(--font-poppins), sans-serif",
            color: "#fff",
            letterSpacing: "-0.02em",
          }}
        >
          The night doesn&apos;t wait —{" "}
          <span
            className="shine-scroll relative inline-block"
            style={{
              background:
                "linear-gradient(90deg,#f1c932,#ff5400,#bf03fb,#0df2c5)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundSize: "200% auto",
              animation: "shine 2.5s linear infinite",
            }}
          >
            neither should you.
          </span>
        </h2>
        <p
          className="text-sm text-gray-400 mb-10"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          Reserve a table, catch the latest events, host an event, or partner
          with us.
        </p>

        {/* 4 CTA Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-4 w-full max-w-5xl mx-auto md:min-h-[44vh]">
          {/* Reserve Table */}
          <a
            href={reservationFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex w-full items-center justify-center overflow-hidden border-2 px-7 py-6 text-center text-[18px] font-extrabold uppercase tracking-[0.2em] transition-all duration-300 md:py-7 md:text-sm"
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              borderColor: "#f1c932",
              color: "#f1c932",
              boxShadow:
                "0 0 42px rgba(241,201,50,0.45), inset 0 0 22px rgba(241,201,50,0.1)",
            }}
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
              Reserve Table
            </span>
            <div className="absolute inset-0 -translate-x-full transform bg-[#f1c932] transition-transform duration-500 ease-out group-hover:translate-x-0" />
          </a>

          {/* View Events → Upcoming events */}
          <button
            type="button"
            aria-label="View upcoming events"
            onClick={() => {
              document
                .getElementById("events")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group relative w-full overflow-hidden border-2 px-6 py-6 text-[20px] font-bold uppercase tracking-[0.2em] transition-all duration-300 md:h-full md:py-7 md:text-sm"
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              borderColor: "#bf03fb",
              color: "#bf03fb",
              boxShadow:
                "0 0 20px rgba(191,3,251,0.2), inset 0 0 20px rgba(191,3,251,0.05)",
            }}
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
              View Events
            </span>
            <div className="absolute inset-0 -translate-x-full transform bg-[#bf03fb] transition-transform duration-500 ease-out group-hover:translate-x-0" />
          </button>

          {/* Reserve for Events */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex w-full items-center justify-center overflow-hidden border-2 px-7 py-6 text-center text-[18px] font-extrabold uppercase tracking-[0.2em] transition-all duration-300 md:py-7 md:text-sm"
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              borderColor: "#0df2c5",
              color: "#0df2c5",
              boxShadow:
                "0 0 20px rgba(0,242,197,0.2), inset 0 0 20px rgba(0,242,197,0.05)",
            }}
          >
            <span className="relative z-10 group-hover:text-black transition-colors duration-300">
              Reserve for Events
            </span>
            <div className="absolute inset-0 bg-[#0df2c5] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
          </a>

          {/* Sponsorships */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex w-full items-center justify-center overflow-hidden border-2 px-7 py-6 text-center text-[18px] font-extrabold uppercase tracking-[0.2em] transition-all duration-300 md:py-7 md:text-sm"
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              borderColor: "#ff5400",
              color: "#ff5400",
              boxShadow:
                "0 0 20px rgba(255,84,0,0.2), inset 0 0 20px rgba(255,84,0,0.05)",
            }}
          >
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">
              Sponsorships
            </span>
            <div className="absolute inset-0 bg-[#ff5400] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
          </a>
        </div>
      </div>
    </section>
    </>
  );
}
