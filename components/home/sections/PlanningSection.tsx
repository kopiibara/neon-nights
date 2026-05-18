import { reservationFormUrl } from "../home-content";

export default function PlanningSection() {
  return (
    <>
    <section className="px-6 md:px-10 py-24 border-b border-neon-gold/10 relative overflow-hidden bg-card/30">
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-3 mb-6">
          <div className="w-8 h-px bg-neon-gold" />
          <p className="text-[11px] tracking-[5px] text-neon-gold uppercase font-sans font-semibold">
            While you&apos;re planning
          </p>
          <div className="w-8 h-px bg-neon-gold" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-sans">
          Hours, tables & the little things
        </h2>
        <p className="text-muted text-sm md:text-base leading-relaxed max-w-2xl mx-auto mb-10">
          A quick snapshot of how the night runs, how to lock in a table, and
          what helps you get through the door without a hitch — so you can
          spend less time wondering and more time on the floor.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <div className="bg-card/60 border border-neon-gold/20 p-8">
            <h3 className="text-lg font-semibold text-neon-gold mb-4 font-sans">
              When we&apos;re open & how the room builds
            </h3>
            <ul className="space-y-3 text-[14px] text-muted">
              <li className="flex items-start gap-3">
                <span className="text-neon-gold mt-1">✓</span>
                <span>
                  Doors are{" "}
                  <strong className="text-card-foreground">8PM — 6AM</strong>{" "}
                  — we keep the lights low and the energy high until sunrise.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-neon-gold mt-1">✓</span>
                <span>
                  DJs and the dance floor usually pick up as the night goes
                  on. Drop in early for cocktails and conversation, or arrive
                  later when the room is full tilt.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-neon-gold mt-1">✓</span>
                <span>
                  Planning a long one? Grab water or a non-alcoholic option at
                  the bar anytime — our bartenders are happy to mix something
                  refreshing.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-card/60 border border-neon-magenta/20 p-8">
            <h3 className="text-lg font-semibold text-neon-magenta mb-4 font-sans">
              Tables, groups & entry
            </h3>
            <ul className="space-y-3 text-[14px] text-muted">
              <li className="flex items-start gap-3">
                <span className="text-neon-magenta mt-1">✓</span>
                <span>
                  Birthdays, reunions, or a bigger crew?{" "}
                  <a
                    href={reservationFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-card-foreground underline decoration-neon-magenta/35 underline-offset-2 transition-colors hover:text-neon-gold"
                  >
                    Reserve a table
                  </a>{" "}
                  via our form (opens in a new tab) so you have a home base —
                  or message us and we&apos;ll help you choose the right spot.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-neon-magenta mt-1">✓</span>
                <span>
                  Corporate nights, brand launches, or private blocks — tell
                  us your headcount and vibe; we&apos;ll walk you through
                  packages and timing.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-neon-magenta mt-1">✓</span>
                <span>
                  Neon Nights is{" "}
                  <strong className="text-card-foreground">21+</strong>.
                  Please bring a valid government ID so we can check you in at
                  the door.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-8 text-[13px] text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Find us at{" "}
          <strong className="text-card-foreground">
            5021 P. Burgos St., Poblacion, Makati
          </strong>
          . If anything about your visit is unclear, tap{" "}
          <strong className="text-card-foreground">Contact us</strong> —
          we&apos;re here to help you.
        </p>
      </div>
    </section>
    </>
  );
}
