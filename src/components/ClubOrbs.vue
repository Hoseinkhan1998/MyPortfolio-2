<template>
  <div v-beat class="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
    <div class="orb orb-cyan"></div>
    <div class="orb orb-magenta"></div>
    <div class="orb orb-violet"></div>
    <div class="orb orb-blue"></div>
  </div>
</template>

<style scoped>
/* `translate` drifts and `scale` follows the bass, so neither needs layout */
.orb {
  --size: max(20vw, 180px);
  position: absolute;
  width: var(--size);
  height: var(--size);
  border-radius: 50%;
  background: radial-gradient(circle, rgb(var(--orb)) 0%, rgb(var(--orb) / 0.3) 45%, transparent 70%);
  opacity: calc(0.12 + var(--glow-intensity) * 0.7);
  scale: calc(1 + var(--glow-intensity) * var(--punch));
  animation: orb-drift 12s infinite alternate ease-in-out;
  will-change: translate, scale, opacity;
}

.orb-cyan {
  --orb: 6 182 212;
  --punch: 0.9;
  --to: 30vw -4vh;
  top: 10%;
  left: 15%;
}

.orb-magenta {
  --orb: 192 38 211;
  --punch: 0.8;
  --to: -26vw 6vh;
  --size: max(16vw, 150px);
  right: 15%;
  bottom: 15%;
  animation-duration: 14s;
}

.orb-violet {
  --orb: 124 58 237;
  --punch: 0.8;
  --to: -22vw 12vh;
  --size: max(25vw, 220px);
  top: 40%;
  left: 35%;
  animation-duration: 16s;
}

.orb-blue {
  --orb: 37 99 235;
  --punch: 1;
  --to: 24vw -18vh;
  --size: max(17vw, 160px);
  bottom: 10%;
  left: 10%;
  animation-duration: 10s;
}

@keyframes orb-drift {
  to {
    translate: var(--to);
  }
}
</style>
