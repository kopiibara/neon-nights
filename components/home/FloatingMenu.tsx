"use client";

type FloatingMenuProps = { isOpen: boolean; onOpenChange: (isOpen: boolean) => void; };

export default function FloatingMenu({ isOpen, onOpenChange }: FloatingMenuProps) {
  const isMenuOpen = isOpen;
  const setIsMenuOpen = onOpenChange;

  return (
    <>
      {/* Floating Menu Button - Fixed Top Left */}
      <button
        type="button"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className={`fixed left-6 top-6 z-[9999] flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border bg-black/80 text-neon-gold backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-neon-gold hover:shadow-[0_0_30px_rgba(241,201,50,0.35)] ${isMenuOpen
          ? "border-neon-gold shadow-[0_0_32px_rgba(241,201,50,0.38)]"
          : "border-neon-gold/40 shadow-[0_0_25px_rgba(241,201,50,0.25)]"
          }`}
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={isMenuOpen}
        aria-controls="floating-menu"
      >
        <span className="relative flex h-5 w-6 flex-col justify-center gap-1">
          <span className="block h-0.5 w-full bg-current" />
          <span className="block h-0.5 w-full bg-current" />
        </span>
      </button>

      {isMenuOpen ? (
        <nav
          id="floating-menu"
          className="fixed left-6 top-20 z-9999 w-56 overflow-hidden border border-neon-gold/35 bg-black/85 p-2 text-sm text-foreground shadow-[0_0_34px_rgba(241,201,50,0.22)] backdrop-blur-xl"
          aria-label="Floating menu"
        >
          {[
            { label: "Reserve", href: "#make-your-move" },
            { label: "Quick Info", href: "#experience-section" },
            { label: "Packages", href: "#bottle-packages" },
            { label: "Events", href: "#events" },
            { label: "Blog", href: "#blog" },
            { label: "Gallery", href: "#gallery" }


          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="group flex items-center justify-between  px-4 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-foreground/80 transition-all duration-200 hover:bg-neon-gold/10 hover:text-neon-gold hover:shadow-[inset_0_0_18px_rgba(241,201,50,0.08)]"
            >
              <span>{item.label}</span>
              <span
                className="h-1.5 w-1.5 rounded-full bg-neon-gold/45 shadow-[0_0_10  px_rgba(241,201,50,0.45)] transition-all duration-200 group-hover:bg-neon-gold group-hover:shadow-[0_0_14px_rgba(241,201,50,0.8)]"
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>
      ) : null}
    </>
  );
}
