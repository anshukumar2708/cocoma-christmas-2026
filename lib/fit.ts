/**
 * Keeps the unscratched invite on one screen: while <html> has the `locked` class,
 * the stage is scaled (via --fit) so it plus the hint line fit the viewport, and the
 * page cannot scroll. Once revealed, --fit returns to 1 and the page scrolls normally.
 *
 * Self-contained on purpose: it is also inlined (via toString) as a pre-paint script.
 */
export function fitStage() {
  const root = document.documentElement;
  const stage = document.getElementById("stage");
  if (!stage || !root.classList.contains("locked")) {
    root.style.setProperty("--fit", "1");
    return;
  }
  const foot = document.getElementById("foot");
  const main = stage.closest("main");
  const cs = main ? getComputedStyle(main) : null;
  const pad = cs ? (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0) : 0;
  const h = stage.offsetHeight;
  // 1px of slack so rounding can never leave a scrollable sliver
  const avail = window.innerHeight - pad - (foot ? foot.offsetHeight : 0) - 1;
  const fit = Math.max(0.5, Math.min(1, avail / h));
  root.style.setProperty("--fit", String(fit));
  root.style.setProperty("--stage-h", h + "px");
}

/** Runs before first paint: lock scrolling and size the stage, so there is no jump. */
export const FIT_SCRIPT = `document.documentElement.classList.add("locked");(${fitStage.toString()})();`;
