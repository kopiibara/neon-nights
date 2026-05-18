export default function InfoBar() {
  return (
    <>
    {/* Info bar */}
    <div className="grid grid-cols-1 md:grid-cols-3 border-b border-neon-gold/10 bg-card/50 backdrop-blur-sm">
      {[
        {
          label: "Open hours",
          value: "8PM — 6AM",
          sub: "Monday to Sunday",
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
          value: "+639 566 186 896 (Whatsapp)",
          sub: "Contact us",
          accent: "neon-magenta",
        },
      ].map((item, i) => (
        <div
          key={i}
          className="px-8 md:px-10 py-8 border-b md:border-b-0 md:border-r border-neon-gold/10 last:border-r-0 last:border-b-0 group hover:bg-neon-gold/5 transition-colors"
        >
          <p
            className={`text-[11px] tracking-[3px] uppercase mb-2 font-sans font-medium ${item.accent === "neon-gold"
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
    </>
  );
}
