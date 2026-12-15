"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { fitStage } from "@/lib/fit";
import { burstConfetti, clearedRatio, paintFoil, startSnow, type FoilFonts } from "@/lib/foil";
import { createJingle, type Jingle } from "@/lib/jingle";
import { MusicToggle } from "./MusicToggle";

const REVEAL_AT = 0.34;
const BRUSH = 58;
const MUTE_KEY = "cocoma-music-muted";

function readFonts(): FoilFonts {
  const css = getComputedStyle(document.documentElement);
  const anton = css.getPropertyValue("--font-anton").trim() || "Anton";
  const jakarta = css.getPropertyValue("--font-jakarta").trim() || '"Plus Jakarta Sans"';
  return {
    display: `${anton},"Bebas Neue","Arial Narrow",Impact,sans-serif`,
    body: `${jakarta},system-ui,sans-serif`,
  };
}

interface InviteProps {
  /** Card face under the foil (server-rendered). */
  stage: ReactNode;
  /** Content revealed after scratching (server-rendered). */
  rest: ReactNode;
}

export default function Invite({ stage, rest }: InviteProps) {
  const [revealed, setRevealed] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const foilRef = useRef<HTMLCanvasElement>(null);
  const snowRef = useRef<HTMLCanvasElement>(null);
  const revealedRef = useRef(false);
  const audioRef = useRef<Jingle | null>(null);
  const [musicOn, setMusicOn] = useState(true);

  const getAudio = useCallback(() => (audioRef.current ??= createJingle()), []);

  const reveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setRevealed(true);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) burstConfetti();

    // Jingle Bells starts by itself on the reveal (the scratch already unlocked audio),
    // unless the visitor muted it on an earlier visit.
    let muted = false;
    try {
      muted = localStorage.getItem(MUTE_KEY) === "1";
    } catch {}
    const audio = getAudio();
    audio.setMuted(muted);
    audio.start();
    setMusicOn(!muted);
  }, [getAudio]);

  const toggleMusic = useCallback(() => {
    const on = !musicOn;
    setMusicOn(on);
    const audio = getAudio();
    audio.start();
    audio.setMuted(!on);
    try {
      localStorage.setItem(MUTE_KEY, on ? "0" : "1");
    } catch {}
  }, [musicOn, getAudio]);

  // Release the audio engine when leaving the page.
  useEffect(() => () => audioRef.current?.dispose(), []);

  // Gold foil: paint, keep it sized to the stage, and rub it away.
  useEffect(() => {
    const stageEl = stageRef.current;
    const cv = foilRef.current;
    const ctx = cv?.getContext("2d", { willReadFrequently: true });
    if (!stageEl || !cv || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let touched = false;
    let drawing = false;
    let last: { x: number; y: number } | null = null;
    let pw = 0;
    let ph = 0;

    const paint = () => {
      if (revealedRef.current) return;
      const w = stageEl.clientWidth;
      const h = stageEl.clientHeight;
      if (w < 2 || h < 2) return;
      if (touched && w === pw && h === ph) return; // don't wipe someone's scratching mid-way
      pw = w;
      ph = h;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      paintFoil(cv, ctx, w, h, dpr, readFonts());
      // the canvas foil is drawn: retire the server-rendered CSS stand-in
      stageEl.dataset.foil = "ready";
    };

    const pos = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      // the stage may be scaled down to fit the screen; map back to canvas CSS pixels
      const s = cv.offsetWidth ? r.width / cv.offsetWidth : 1;
      return { x: (e.clientX - r.left) / s, y: (e.clientY - r.top) / s };
    };
    const rub = (p: { x: number; y: number }) => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = BRUSH;
      if (last) {
        ctx.beginPath();
        ctx.moveTo(last.x, last.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, BRUSH / 2, 0, 7);
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";
      last = p;
    };

    const down = (e: PointerEvent) => {
      if (revealedRef.current) return;
      touched = true;
      drawing = true;
      last = null;
      rub(pos(e));
      e.preventDefault();
    };
    const move = (e: PointerEvent) => {
      if (!drawing || revealedRef.current) return;
      rub(pos(e));
      e.preventDefault();
    };
    const up = () => {
      if (!drawing) return;
      drawing = false;
      last = null;
      if (clearedRatio(cv, ctx) > REVEAL_AT) reveal();
    };

    paint();
    cv.addEventListener("pointerdown", down);
    cv.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("resize", paint);
    window.addEventListener("load", paint);
    const ro = new ResizeObserver(paint);
    ro.observe(stageEl);
    document.fonts?.ready.then(paint);
    const fonts = readFonts();
    Promise.all([document.fonts?.load(`400 40px ${fonts.display}`), document.fonts?.load(`600 15px ${fonts.body}`)]).then(
      paint,
      () => {},
    );
    const timers = [window.setTimeout(paint, 250), window.setTimeout(paint, 900)];

    return () => {
      cv.removeEventListener("pointerdown", down);
      cv.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("resize", paint);
      window.removeEventListener("load", paint);
      ro.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [reveal]);

  // One-screen, no-scroll landing until revealed; then restore full size and scrolling.
  useEffect(() => {
    document.documentElement.classList.toggle("locked", !revealed);
    fitStage();
    if (revealed || !stageRef.current) return;
    const ro = new ResizeObserver(fitStage);
    ro.observe(stageRef.current);
    window.addEventListener("resize", fitStage);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fitStage);
    };
  }, [revealed]);

  // Snow starts falling once the invite is open.
  useEffect(() => {
    if (!revealed || !snowRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return startSnow(snowRef.current);
  }, [revealed]);

  return (
    <>
      <canvas
        ref={snowRef}
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-40 size-full transition-opacity duration-[1.2s] ease-[ease] ${
          revealed ? "opacity-100" : "opacity-0"
        }`}
      />

      {revealed && <MusicToggle on={musicOn} onToggle={toggleMusic} />}

      <main className="relative z-2 mx-auto max-w-[600px] px-4 pt-6 pb-20 sm:pt-16">
        <article aria-label="Invitation to Santa's After Hours">
          <div
            id="stage"
            ref={stageRef}
            className={`fit-stage relative isolate overflow-hidden shadow-card ${
              revealed ? "lit rounded-t-3xl rounded-b-none" : "rounded-3xl"
            }`}
          >
            {stage}

            {/* CSS gold foil in the HTML itself, so the invite is never visible before the
                canvas foil is painted (e.g. on refresh, before JavaScript loads) */}
            <div aria-hidden="true" className="foil-fallback">
              <div className="foil-fallback-plate">
                <span className="foil-fallback-title font-display">RUB HERE</span>
                <span className="foil-fallback-sub font-body">your invite is underneath</span>
                <span className="foil-fallback-dot" />
              </div>
            </div>

            <canvas
              ref={foilRef}
              // first touch of the foil counts as the gesture that lets music play on reveal
              onPointerDown={() => getAudio().unlock()}
              role="img"
              aria-label="Gold scratch panel. Rub here: your invite is underneath."
              className={`absolute inset-0 z-5 block size-full! touch-none transition-opacity duration-900 ease-[ease] ${
                revealed ? "pointer-events-none opacity-0" : "cursor-grab active:cursor-grabbing"
              }`}
            />
            <div
              aria-hidden="true"
              className={`glint pointer-events-none absolute inset-0 z-6 overflow-hidden transition-opacity duration-600 ease-[ease] ${
                revealed ? "opacity-0" : ""
              }`}
            />

            {!revealed && (
              <button
                type="button"
                onClick={reveal}
                className="sr-only z-7 rounded-full bg-ink px-5 py-3 text-[14px] leading-none font-bold text-yellow focus:not-sr-only focus:absolute focus:bottom-6 focus:left-1/2 focus:-translate-x-1/2 focus:outline-2 focus:outline-offset-2 focus:outline-white"
              >
                Reveal the invitation
              </button>
            )}
          </div>

          <div className={revealed ? "block" : "hidden"}>{rest}</div>
        </article>

        <p
          id="foot"
          aria-live="polite"
          className="px-4 pt-6 text-center text-[14px] leading-[1.5] font-semibold tracking-[.04em] text-mute"
        >
          {revealed ? "See you on the 24th 🎉" : "Scratch the gold to open it."}
        </p>
      </main>
    </>
  );
}
