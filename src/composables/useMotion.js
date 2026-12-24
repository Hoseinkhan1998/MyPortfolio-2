export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Vue sets `muted` as a property only, and phones look for the attribute
export const vSilent = {
  created(video) {
    video.defaultMuted = true;
    video.muted = true;
  },
};

export const hasFinePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
