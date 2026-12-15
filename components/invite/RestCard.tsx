import type { ComponentType, SVGProps } from "react";
import { CALENDAR_URL, ORGANIZATION } from "@/lib/site";
import Countdown from "./Countdown";
import Lights from "./Lights";
import { CalendarIcon, FoodIcon, GamesIcon, GiftIcon, MusicIcon, PhotosIcon } from "./icons";

const SECTION = "px-6 pt-12 xs:px-10";
const LABEL = "font-body leading-none font-bold text-mute uppercase";

const HIGHLIGHTS: { label: string; Icon: ComponentType<SVGProps<SVGSVGElement>> }[] = [
  { label: "MUSIC", Icon: MusicIcon },
  { label: "FOOD", Icon: FoodIcon },
  { label: "GAMES", Icon: GamesIcon },
  { label: "PHOTOS", Icon: PhotosIcon },
];

/**
 * Everything revealed once the foil is scratched off.
 * Direct children are animated in sequence by `.stagger`, so keep them flat.
 */
export default function RestCard() {
  return (
    <div className="bg-card-rest stagger relative rounded-b-3xl shadow-card">
      <Countdown />

      <section className={SECTION} aria-labelledby="invite-lead">
        <div className="mx-auto max-w-[46ch]">
          <h2
            id="invite-lead"
            className="glow-yellow-soft mb-6 font-serif text-[28px] leading-[1.2] font-normal tracking-[-.005em] text-yellow italic"
          >
            Jingle Bells, Creative Spells &amp; Christmas Tales!
          </h2>
          <div className="space-y-4 text-[16px] leading-[1.8] text-copy">
            <p>
              It&apos;s that time of the year when the lights get brighter, the colours get louder and
              the festive spirit takes over.
            </p>
            <p>
              After all the deadlines, creative briefs, edits, meetings and endless screen time —
              it&apos;s time to hit pause, leave work mode behind and make room for some Christmas
              madness.
            </p>
            <p>
              We&apos;re bringing the Cocoma family together for an afternoon of festive cheer, fun
              surprises, Secret Santa moments and plenty of laughter.
            </p>
          </div>
        </div>
      </section>

      <section className={SECTION} aria-labelledby="pass-title">
        <div className="pass relative rounded-2xl">
          <h2
            id="pass-title"
            className="glow-yellow-admit flex items-center justify-center gap-2 border-b border-dashed border-yellow/35 p-4 text-[12px] leading-none font-extrabold tracking-[.32em] text-yellow"
          >
            ★ &nbsp;ADMIT ONE&nbsp; ★
          </h2>
          <dl className="grid grid-cols-3">
            <div className="pcell px-2 py-6 text-center max-[359px]:px-1">
              <dt className={`${LABEL} text-[10px] tracking-[.12em] whitespace-nowrap max-[359px]:text-[9px] max-[359px]:tracking-[.04em]`}>DATE</dt>
              <dd className="mt-2 font-display text-[30px] max-[359px]:whitespace-nowrap max-[359px]:text-[24px] leading-none font-normal tracking-[.01em] text-white">
                <time dateTime="2026-12-24">24 DEC</time>
              </dd>
              <dd className="mt-2 text-[13px] leading-[1.2] font-medium text-mute">Thursday</dd>
            </div>
            <div className="pcell px-2 py-6 text-center max-[359px]:px-1">
              <dt className={`${LABEL} text-[10px] tracking-[.12em] whitespace-nowrap max-[359px]:text-[9px] max-[359px]:tracking-[.04em]`}>TIME</dt>
              <dd className="mt-2 font-display text-[30px] max-[359px]:whitespace-nowrap max-[359px]:text-[24px] leading-none font-normal tracking-[.01em] text-white">
                SECOND
              </dd>
              <dd className="mt-2 text-[13px] leading-[1.2] font-medium text-mute">Half</dd>
            </div>
            <div className="pcell px-2 py-6 text-center max-[359px]:px-1">
              <dt className={`${LABEL} text-[10px] tracking-[.12em] whitespace-nowrap max-[359px]:text-[9px] max-[359px]:tracking-[.04em]`}>DRESS CODE</dt>
              <dd className="glow-red mt-2 font-display text-[30px] max-[359px]:whitespace-nowrap max-[359px]:text-[24px] leading-none font-normal tracking-[.01em] text-red">
                RED &amp;
              </dd>
              <dd className="mt-1 font-display text-[22px] max-[359px]:text-[18px] leading-none font-normal tracking-[.01em] text-white">
                WHITE
              </dd>
            </div>
          </dl>
        </div>

        <ul className="grid grid-cols-4 gap-2 pt-2" aria-label="What to expect">
          {HIGHLIGHTS.map(({ label, Icon }) => (
            <li key={label} className="tile flex flex-col items-center gap-2 px-2 py-4 max-[359px]:px-1">
              <span
                aria-hidden="true"
                className="bg-icon-orb grid size-11 place-items-center rounded-full text-yellow"
              >
                <Icon className="orb-icon size-[22px]" />
              </span>
              <span className={`${LABEL} text-[10px] tracking-[.16em] max-[359px]:tracking-[.06em]`}>{label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={SECTION} aria-labelledby="santa-title">
        <div className="santa relative overflow-hidden rounded-2xl px-6 py-8">
          <h2
            id="santa-title"
            className="santa-title flex items-center gap-4 font-display text-[36px] leading-[.95] font-normal tracking-[.005em] text-white"
          >
            <GiftIcon aria-hidden="true" className="size-9 flex-none" />
            SECRET SANTA IS HERE
          </h2>
          <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.75] text-santa-copy">
            It&apos;s your turn to play Santa. Pick a gift, add a little thought, get creative and make
            someone&apos;s day brighter.
          </p>
          <p className="bg-budget mt-6 inline-flex min-h-12 -rotate-[1.5deg] items-center rounded-lg px-6 py-2 font-display text-[22px] leading-none font-normal tracking-[.04em] text-ink">
            GIFT BUDGET &nbsp;₹500
          </p>
          <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.75] text-santa-copy">
            Keep it fun, thoughtful and a little unexpected. And remember — your identity stays under
            wraps until the big reveal.
          </p>
        </div>
      </section>

      <section className={SECTION}>
        <div className="mx-auto max-w-[46ch] text-center">
          <p className="text-[16px] leading-[1.8] text-copy">
            Bring your festive spirit, your best Christmas look and your party energy. Let&apos;s make
            this an afternoon of good vibes, happy surprises and memories worth talking about long
            after the decorations come down.
          </p>
          <p className="glow-yellow-soft mt-8 font-serif text-[26px] leading-[1.3] text-yellow italic">
            Because at Cocoma, we don&apos;t just create trends —<br />
            we create memories.
          </p>
        </div>
      </section>

      <a
        className="cta mx-6 mt-10 flex min-h-14 items-center justify-center gap-4 rounded-2xl px-6 py-4 font-display text-[20px] leading-none font-normal tracking-[.08em] text-ink no-underline xs:mx-10"
        href={CALENDAR_URL}
        target="_blank"
        rel="noopener"
      >
        <CalendarIcon aria-hidden="true" className="size-[22px] flex-none" />
        ADD TO MY CALENDAR
        <span className="sr-only"> (opens Google Calendar in a new tab)</span>
      </a>

      <p className="px-6 pt-8 pb-10 text-center text-[13px] leading-none font-semibold tracking-[.08em] text-mute">
        Team {ORGANIZATION}
      </p>

      <Lights />

      <footer className="bg-footbar rounded-b-3xl p-4 text-center font-display text-[18px] leading-none font-normal tracking-[.14em] text-ink">
        HO HO HO, OFF THE CLOCK
      </footer>
    </div>
  );
}
