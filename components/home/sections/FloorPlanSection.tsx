import Image from "next/image";
import { floorPlanReservationUrl, reservationFormUrl, whatsappUrl } from "../home-content";

export default function FloorPlanSection() {
  return (
    <>
    <section
      id="floor-plan"
      className="relative border-b border-neon-gold/10 bg-card/25 px-6 py-24 md:px-10"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 0%, rgba(241,201,50,0.07) 0%, transparent 55%), radial-gradient(ellipse 40% 50% at 100% 100%, rgba(13,242,197,0.05) 0%, transparent 45%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-2 h-px w-20 bg-gradient-to-r from-neon-gold via-neon-orange to-neon-magenta" />
        <p className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[5px] text-neon-gold">
          Plan your table
        </p>
        <h2 className="mb-4 font-sans text-3xl font-bold text-white md:text-5xl">
          Floor plan &amp; reservation details
        </h2>
        <p className="mb-10 max-w-3xl text-sm leading-relaxed text-muted md:text-base">
          Explore the layout of Neon Nights — dance floor, DJ booth, lounge
          couches, games, and bar — then match your crew size to the right
          spot. All minimums and capacities on the chart are in{" "}
          <strong className="text-card-foreground">
            Philippine Pesos (PHP)
          </strong>
          ; confirm the latest rates when you book.
        </p>

        <div className="relative mb-14 overflow-hidden rounded-2xl border border-neon-gold/25 bg-black/40 shadow-[0_0_60px_rgba(241,201,50,0.08),0_0_80px_rgba(13,242,197,0.05)]">
          <Image
            src={floorPlanReservationUrl}
            alt="Neon Nights Makati — floor plan map with table codes (T1–T26), bar stools (B1–B13), billiard and beer pong areas, and reservation pricing"
            width={2400}
            height={1350}
            className="h-auto w-full"
            sizes="(max-width: 768px) 100vw, 1152px"
            loading="lazy"
            fetchPriority="low"
          />
          <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
        </div>

        <div className="mb-12 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="mb-4 font-sans text-lg font-semibold text-neon-cyan">
              Reading the map
            </h3>
            <ul className="space-y-3 text-[14px] leading-relaxed text-muted">
              <li className="flex gap-3">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-cyan"
                  style={{ boxShadow: "0 0 10px rgba(13,242,197,0.7)" }}
                />
                <span>
                  <strong className="text-card-foreground">
                    Dance floor &amp; DJ booth
                  </strong>{" "}
                  sit at the heart of the room — lounge tables{" "}
                  <strong className="text-card-foreground">T1–T26</strong>{" "}
                  curve around them and continue along the perimeter walls for
                  a full view of the night.
                </span>
              </li>
              <li className="flex gap-3">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-gold"
                  style={{ boxShadow: "0 0 10px rgba(241,201,50,0.7)" }}
                />
                <span>
                  <strong className="text-card-foreground">
                    Bar &amp; cocktail seating
                  </strong>{" "}
                  uses stool codes like{" "}
                  <strong className="text-card-foreground">B1–B13</strong>{" "}
                  along the bar rails — ideal for walk-up drinks and lighter
                  stays.
                </span>
              </li>
              <li className="flex gap-3">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-magenta"
                  style={{ boxShadow: "0 0 10px rgba(191,3,251,0.7)" }}
                />
                <span>
                  <strong className="text-card-foreground">
                    Billiard, beer pong &amp; shisha
                  </strong>{" "}
                  zones are marked on the left and lower plan — perfect
                  add-ons before you hit the floor or between DJ sets.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/40" />
                <span>
                  <strong className="text-card-foreground">
                    Entrance, stairs, restrooms &amp; storage
                  </strong>{" "}
                  are labeled for orientation; staff can help you pick the
                  best route for bottle service and large groups.
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-sans text-lg font-semibold text-neon-gold">
              Reservation snapshot
            </h3>
            <ul className="space-y-3 text-[14px] leading-relaxed text-muted">
              <li className="flex gap-3">
                <span className="font-sans text-neon-gold">●</span>
                <span>
                  <strong className="text-card-foreground">
                    Table couches:
                  </strong>{" "}
                  mix of 5–7 guest booths and linked{" "}
                  <strong className="text-card-foreground">12 PAX</strong>{" "}
                  combinations (e.g. paired tables) with tiered minimums from
                  PHP 5,000 up to PHP 15,000 on the chart — match the code on
                  the map to the list.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-sans text-neon-gold">●</span>
                <span>
                  <strong className="text-card-foreground">
                    Billiard &amp; beer pong:
                  </strong>{" "}
                  smaller 2 PAX billiard slots, mid-size groups, and large
                  combined beer-pong blocks — each block shows PAX and minimum
                  on the graphic.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-sans text-neon-gold">●</span>
                <span>
                  <strong className="text-card-foreground">
                    Cocktail tables &amp; bar chairs:
                  </strong>{" "}
                  cocktail tables for up to ~4 guests (per-chart minimum); bar
                  chairs as marked with{" "}
                  <strong className="text-card-foreground">
                    no consumable minimum
                  </strong>{" "}
                  on the plan.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-sans text-neon-gold">●</span>
                <span>
                  <strong className="text-card-foreground">
                    Hours on plan:
                  </strong>{" "}
                  Monday–Sunday,{" "}
                  <strong className="text-card-foreground">
                    8:00 PM – 6:00 AM
                  </strong>{" "}
                  next day — same night-owl window as the rest of the site.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 md:flex-row md:items-center">
          <div className="text-[13px] leading-relaxed text-muted">
            <p className="mb-1 font-sans text-[11px] uppercase tracking-[3px] text-neon-gold/80">
              Bookings &amp; inquiries
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-lg font-semibold text-neon-gold transition-colors hover:text-neon-orange"
            >
              +639 566 186 896 (WhatsApp)
            </a>
            <p className="mt-2 max-w-md text-[12px] text-muted-foreground">
              5021 P. Burgos St., Brgy. Poblacion, Makati City — same number
              for table holds, packages, and general questions.
            </p>
          </div>
          <a
            href={reservationFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center border border-neon-gold/50 bg-neon-gold/10 px-8 py-3 font-sans text-[12px] font-semibold uppercase tracking-[0.2em] text-neon-gold transition-colors hover:border-neon-gold hover:bg-neon-gold/20"
          >
            Reserve a table
          </a>
        </div>
      </div>
    </section>
    </>
  );
}
