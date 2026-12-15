"use client";

import { useSyncExternalStore } from "react";
import { EVENT_START } from "@/lib/site";

const TARGET = new Date(EVENT_START).getTime();
const LABEL = "font-body text-[11px] leading-none font-bold tracking-[.22em] text-mute uppercase";

// One shared 1s clock; the snapshot only changes once a second.
function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}
const getNow = () => Math.floor(Date.now() / 1000) * 1000;
const getServerNow = () => null;

const pad = (n: number) => String(n).padStart(2, "0");

export default function Countdown() {
  const now = useSyncExternalStore(subscribe, getNow, getServerNow);
  const gap = now === null ? null : TARGET - now;
  const over = gap !== null && gap <= 0;

  const units: [string, string][] =
    gap === null || over
      ? [["--", "DAYS"], ["--", "HRS"], ["--", "MIN"], ["--", "SEC"]]
      : [
          [String(Math.floor(gap / 864e5)), "DAYS"],
          [pad(Math.floor((gap % 864e5) / 36e5)), "HRS"],
          [pad(Math.floor((gap % 36e5) / 6e4)), "MIN"],
          [pad(Math.floor((gap % 6e4) / 1e3)), "SEC"],
        ];

  return (
    <>
      <section
        aria-label="Countdown to the party"
        className={`grid grid-cols-4 gap-2 px-6 pt-12 xs:px-10 ${over ? "hidden" : ""}`}
      >
        {units.map(([value, unit]) => (
          <div key={unit} className="tile flap relative overflow-hidden px-2 py-4 text-center">
            <div
              className="glow-yellow-sm font-display text-[40px] leading-none font-normal text-yellow tabular-nums"
              suppressHydrationWarning
            >
              {value}
            </div>
            <div className={`${LABEL} mt-2`}>{unit}</div>
          </div>
        ))}
      </section>
      <p className={`${LABEL} pt-4 text-center`} role="status">
        {over ? "IT'S PARTY TIME 🎉" : "TILL SANTA CLOCKS OFF"}
      </p>
    </>
  );
}
