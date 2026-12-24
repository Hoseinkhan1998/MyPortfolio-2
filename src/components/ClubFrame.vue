<template>
  <div v-beat class="scanlines" aria-hidden="true"></div>
  <div class="frame" aria-hidden="true"><div class="frame-light"></div></div>
</template>

<style scoped>
.scanlines {
  position: absolute;
  inset: 0;
  z-index: 5;
  background: linear-gradient(transparent 50%, rgb(0 0 0 / 0.25) 50%) 0 0 / 100% 4px;
  opacity: calc(0.2 + var(--glow-intensity) * 0.6);
  pointer-events: none;
}

/* A ring-shaped window onto a light that turns behind it */
.frame {
  position: absolute;
  inset: 0;
  z-index: 20;
  padding: 3px;
  border-radius: inherit;
  overflow: hidden;
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
  pointer-events: none;
}

.frame-light {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 230%; /* still covers the corners of tall phone cards while it turns */
  aspect-ratio: 1;
  translate: -50% -50%;
  background: conic-gradient(#22d3ee, #2563eb, #7c3aed, #c026d3, #7c3aed, #2563eb, #22d3ee);
  animation: frame-turn 6s linear infinite;
}

@keyframes frame-turn {
  to {
    transform: rotate(360deg);
  }
}
</style>
