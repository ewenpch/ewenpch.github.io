{
const glow = e => {
  const el = e.target.closest(".card,.step,.skills div,.contact,.win");
  if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", (e.clientX - r.left) + "px");
  el.style.setProperty("--my", (e.clientY - r.top) + "px");
};
document.addEventListener("pointermove", glow, {passive:true});
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover)").matches;
if (!calm && fine) {
  const map = document.getElementById("lq-map"), off = document.getElementById("lq-off");
  let lensEl = null, amt = 0, goal = 0, raf = 0;
  const tick = () => {
    amt += (goal - amt) * .12;
    map.setAttribute("scale", amt.toFixed(1));
    if (Math.abs(goal - amt) > .2) raf = requestAnimationFrame(tick);
    else { raf = 0; if (!goal && lensEl) { lensEl.classList.remove("lens"); lensEl = null; } }
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
  document.addEventListener("pointerover", e => {
    const el = e.target.closest(".card,.step,.skills div,.contact,.win");
    if (el === lensEl) return;
    if (lensEl) lensEl.classList.remove("lens");
    lensEl = el;
    if (el) { el.classList.add("lens"); goal = 38; } else goal = 0;
    go();
  });
  document.addEventListener("pointermove", e => {
    if (!lensEl) return;
    off.setAttribute("dx", (e.clientX * .25).toFixed(1));
    off.setAttribute("dy", (e.clientY * .25).toFixed(1));
  }, {passive:true});

  const PILLS = ".btn,.filters button,nav .links a,.status,nav";
  const squish = e => {
    const el = e.target.closest(PILLS);
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - .5) * 2, y = ((e.clientY - r.top) / r.height - .5) * 2;
    const big = el.tagName === "NAV" ? .25 : 1;
    el.classList.add("squish", "on");
    el.style.transform = `translate(${(x * 3 * big).toFixed(2)}px,${(y * 2 * big).toFixed(2)}px) scale(${(1 + Math.abs(x) * .05 * big).toFixed(3)},${(1 + Math.abs(y) * .07 * big - Math.abs(x) * .02 * big).toFixed(3)})`;
  };
  document.addEventListener("pointermove", squish, {passive:true});
  document.addEventListener("pointerout", e => {
    const el = e.target.closest(PILLS);
    if (!el || el.contains(e.relatedTarget)) return;
    el.classList.remove("on");
    el.style.transform = "";
  });
}
}
