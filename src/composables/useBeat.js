import { prefersReducedMotion } from "./useMotion";

/* The pulse of the club. It changes on every frame, so it stays out of Vue's
   reactivity. Elements marked with v-beat get --glow-intensity while they are on
   screen; one variable on <html> would restyle every element of the page each
   frame. The equaliser bars are written directly, and MagicRings reads
   `beat.glow` in its own frame loop. */

export const BAR_COUNT = 40;
export const beat = { glow: 0 };

const STILL_GLOW = 0.35; // steady accent for reduced motion
const marked = new Set();
const visible = new Set();
let observer = null;

let bars = [];
let analyser = null;
let levels = null;
let frame = 0;

export const vBeat = {
  mounted(element) {
    marked.add(element);
    observer?.observe(element);
  },
  beforeUnmount(element) {
    marked.delete(element);
    visible.delete(element);
    observer?.unobserve(element);
  },
};

const watchMarked = () => {
  observer = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return visible.delete(target);
        visible.add(target);
        paint(target);
      }),
    { rootMargin: "120px" },
  );
  marked.forEach((element) => observer.observe(element));
};

export const setBars = (elements) => {
  bars = elements;
  if (analyser && prefersReducedMotion()) drawStill();
};

const paint = (element) => element.style.setProperty("--glow-intensity", beat.glow);

const setGlow = (value) => {
  const next = Math.round(value * 50) / 50; // skip changes too small to see
  if (next === beat.glow) return;
  beat.glow = next;
  visible.forEach(paint);
};

const draw = () => {
  frame = requestAnimationFrame(draw);
  analyser.getByteFrequencyData(levels);

  let bass = 0;
  for (let i = 0; i < 10; i++) bass += levels[i];
  setGlow(bass / 2550);

  const step = Math.floor(levels.length / BAR_COUNT) || 1;
  bars.forEach((bar, i) => {
    bar.style.transform = `scaleY(${(levels[i * step] / 255).toFixed(2)})`;
  });
};

const drawStill = () => {
  setGlow(STILL_GLOW);
  bars.forEach((bar, i) => {
    bar.style.transform = `scaleY(${(0.3 + 0.2 * Math.sin(i * 0.9)).toFixed(2)})`;
  });
};

const pause = () => {
  cancelAnimationFrame(frame);
  frame = 0;
};

const onVisibility = () => {
  if (document.hidden) pause();
  else if (!frame) draw();
};

export const startBeat = (source) => {
  stopBeat();
  analyser = source;
  watchMarked();
  if (!analyser || prefersReducedMotion()) return drawStill();
  levels = new Uint8Array(analyser.frequencyBinCount);
  document.addEventListener("visibilitychange", onVisibility);
  if (!document.hidden) draw();
};

export const stopBeat = () => {
  pause();
  document.removeEventListener("visibilitychange", onVisibility);
  analyser = null;
  beat.glow = 0;
  observer?.disconnect();
  observer = null;
  visible.clear();
  marked.forEach((element) => element.style.removeProperty("--glow-intensity"));
};
