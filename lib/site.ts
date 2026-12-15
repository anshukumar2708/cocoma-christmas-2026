/**
 * Single source of truth for the invite's copy-independent facts:
 * where it lives, when the party starts and how to add it to a calendar.
 */

/** Public origin of the deployed site. Override per environment with NEXT_PUBLIC_SITE_URL. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://cocoma-christmas-2026.netlify.app"
).replace(/\/+$/, "");

export const SITE_NAME = "Santa's After Hours";
export const SITE_TITLE = "Santa's After Hours — The Cocoma Christmas Party 2026";
export const SITE_DESCRIPTION =
  "You're invited to Santa's After Hours, the Cocoma Digital Christmas party. Scratch the gold to reveal the date, dress code, Secret Santa budget and a live countdown to 24 December 2026.";

export const ORGANIZATION = "Cocoma Digital";
export const LOCATION = "Cocoma Digital, Andheri West";

/** Party start/end, in India Standard Time. */
export const EVENT_START = "2026-12-24T14:00:00+05:30";
export const EVENT_END = "2026-12-24T18:30:00+05:30";

export const CALENDAR_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  "&text=Santa%27s%20After%20Hours%20%E2%80%94%20Cocoma%20Christmas%20Party" +
  "&dates=20261224T083000Z/20261224T130000Z" +
  "&details=Dress%20code%3A%20Red%20%26%20White.%20Secret%20Santa%20budget%20%E2%82%B9500." +
  "&location=Cocoma%20Digital%2C%20Andheri%20West";

export const HERO_IMAGE = "/butterfly_santa_email.png";
