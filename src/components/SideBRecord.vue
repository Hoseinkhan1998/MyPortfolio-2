<script setup>
import { computed } from "vue";
import { TRACKS } from "../composables/useSideB";

const props = defineProps({
  found: { type: Array, default: () => [] },
  spinning: Boolean,
  fill: { type: Number, default: null }, // 0 to 1: lights the rim up bit by bit, instead of `found`
});

const SEGMENT = 16.5;
const lit = computed(() => (props.fill === null ? [] : TRACKS.map((_, i) => Math.min(Math.max(props.fill * TRACKS.length - i, 0), 1) * SEGMENT)));
</script>

<template>
  <span class="record" aria-hidden="true">
    <svg class="record-layer" viewBox="0 0 200 200">
      <circle cx="100" cy="100" r="99.5" fill="#0a0a0b" stroke="#fff" stroke-opacity=".14" />
      <circle
        v-for="(track, index) in TRACKS"
        :key="track"
        class="record-segment"
        :class="{ 'is-found': found.includes(track) }"
        cx="100"
        cy="100"
        r="92"
        pathLength="100"
        :stroke-dashoffset="-(index * 20 + 1.75)" />
      <template v-for="(length, index) in lit" :key="index">
        <circle
          v-if="length > 0"
          class="record-segment is-found"
          cx="100"
          cy="100"
          r="92"
          pathLength="100"
          :style="{ strokeDasharray: `${length} 100` }"
          :stroke-dashoffset="-(index * 20 + 1.75)" />
      </template>
      <g fill="none" stroke="#fff">
        <circle cx="100" cy="100" r="82" stroke-opacity=".16" />
        <circle v-for="r in [78, 74, 70, 62, 58, 54, 46, 42]" :key="r" cx="100" cy="100" :r="r" stroke-opacity=".08" />
        <circle v-for="r in [66, 50]" :key="r" cx="100" cy="100" :r="r" stroke="#000" stroke-width="3" />
      </g>
    </svg>
    <span class="record-sheen"></span>
    <svg class="record-layer" :class="{ 'record-spin': spinning }" viewBox="0 0 200 200">
      <circle cx="100" cy="100" r="33" fill="#e9e9e7" />
      <circle cx="100" cy="100" r="28" fill="none" stroke="#111" stroke-opacity=".25" />
      <path d="M78 84a27 27 0 0 1 12-9" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round" />
      <rect v-if="spinning" x="89" y="89" width="22" height="22" rx="3" fill="#111" />
      <path v-else d="M91 85h11a8 8 0 0 1 2 15.500a8.500 8.500 0 0 1-1 16.500H91z M96 90v8h6a4 4 0 0 0 0-8z M96 103v9h7a4.500 4.500 0 0 0 0-9z" fill="#111" fill-rule="evenodd" />
    </svg>
  </span>
</template>

<style scoped>
.record {
  position: relative;
  display: block;
  aspect-ratio: 1;
  width: 100%;
  border-radius: 50%;
}

.record-layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.record-segment {
  fill: none;
  stroke: rgb(255 255 255 / 0.2);
  stroke-width: 6;
  stroke-dasharray: 16.5 83.5;
  stroke-linecap: round;
  transform: rotate(-90deg);
  transform-origin: center;
  transition: stroke 0.5s ease-out;
}

.record-segment.is-found {
  stroke: #22d3ee;
}

.record-sheen {
  position: absolute;
  inset: 9%;
  border-radius: 50%;
  background: conic-gradient(
    from 20deg,
    transparent 0deg,
    rgb(255 255 255 / 0.17) 28deg,
    transparent 62deg,
    transparent 180deg,
    rgb(255 255 255 / 0.12) 208deg,
    transparent 242deg
  );
}

/* 33 rpm */
.record-spin {
  animation: record-spin 1.8s linear infinite;
}

@keyframes record-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
