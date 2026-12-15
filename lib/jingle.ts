/**
 * Plays the party soundtrack (public/jingle_bells.mp3) on a loop once the invite opens.
 *
 * Browsers only allow sound after a user gesture, so `unlock()` is called from the
 * first scratch touch (it starts loading the file and primes playback silently,
 * which iOS Safari requires), then `start()` plays it when the invite is revealed.
 */

const SRC = "/jingle_bells.mp3";
const VOLUME = 0.7;
const FADE_MS = 1500;

export interface Jingle {
  /** Load and prime the audio. Call from a user gesture. */
  unlock(): void;
  /** Begin the looping soundtrack (fades in). Safe to call more than once. */
  start(): void;
  setMuted(muted: boolean): void;
  dispose(): void;
}

export function createJingle(): Jingle {
  let el: HTMLAudioElement | null = null;
  let started = false;
  let muted = false;
  let unlocked = false;
  let fadeRaf = 0;
  let hiddenPaused = false;

  function audio() {
    if (el) return el;
    el = new Audio(SRC);
    el.loop = true;
    el.preload = "auto";
    el.volume = 0;
    return el;
  }

  function fadeTo(target: number, ms: number, done?: () => void) {
    const a = audio();
    cancelAnimationFrame(fadeRaf);
    const from = a.volume;
    const t0 = performance.now();
    const step = (now: number) => {
      // rAF timestamps can be slightly earlier than t0, so clamp both ends
      const k = Math.min(1, Math.max(0, (now - t0) / ms));
      a.volume = Math.min(1, Math.max(0, from + (target - from) * k));
      if (k < 1) fadeRaf = requestAnimationFrame(step);
      else done?.();
    };
    fadeRaf = requestAnimationFrame(step);
  }

  function play() {
    const a = audio();
    a.muted = false;
    a.play().then(
      () => fadeTo(VOLUME, FADE_MS),
      // still blocked (no gesture yet): try again on the next interaction
      () => {
        const retry = () => {
          if (started && !muted) play();
        };
        document.addEventListener("pointerdown", retry, { once: true });
        document.addEventListener("keydown", retry, { once: true });
      },
    );
  }

  const onVisibility = () => {
    if (!el || !started || muted) return;
    if (document.hidden) {
      hiddenPaused = true;
      el.pause();
    } else if (hiddenPaused) {
      hiddenPaused = false;
      play();
    }
  };

  return {
    unlock() {
      if (unlocked) return;
      unlocked = true;
      const a = audio();
      a.load();
      if (started) return;
      // a silent play/pause inside the gesture lets later play() calls through on iOS
      a.muted = true;
      a.play().then(
        () => {
          if (!started) {
            a.pause();
            a.currentTime = 0;
          }
          a.muted = false;
        },
        () => {
          a.muted = false;
        },
      );
    },
    start() {
      if (started) return;
      started = true;
      document.addEventListener("visibilitychange", onVisibility);
      const a = audio();
      a.currentTime = 0;
      if (!muted) play();
    },
    setMuted(m) {
      muted = m;
      if (!started || !el) return;
      if (m) {
        fadeTo(0, 250, () => muted && el?.pause());
      } else {
        play();
      }
    },
    dispose() {
      cancelAnimationFrame(fadeRaf);
      document.removeEventListener("visibilitychange", onVisibility);
      if (el) {
        el.pause();
        el.removeAttribute("src");
        el.load();
      }
      el = null;
    },
  };
}
