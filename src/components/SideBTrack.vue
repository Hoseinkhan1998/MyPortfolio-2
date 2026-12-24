<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import { DOCK_ID, TRACK_TITLES, TRACKS, useSideB } from "../composables/useSideB";
import { prefersReducedMotion } from "../composables/useMotion";

const props = defineProps({ track: { type: String, required: true } });

const { t, n } = useI18n();
const { found, collect } = useSideB();

const button = ref(null);
const disc = ref(null);
const inView = ref(false);
const showLabel = ref(false);
const flying = ref(false);

const isFound = computed(() => found.value.includes(props.track));
const name = computed(() => t("sideB.track", { n: n(TRACKS.indexOf(props.track) + 1) }));
const label = computed(() => t(isFound.value ? "sideB.collected" : "sideB.collect", { track: name.value, section: t(TRACK_TITLES[props.track]) }));

let observer;
let labelTimer;
let introduced = false;

onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    inView.value = entry.isIntersecting;
    if (!entry.isIntersecting || introduced || isFound.value) return;
    introduced = true;
    showLabel.value = true;
    labelTimer = setTimeout(() => (showLabel.value = false), 5000);
  }, { threshold: 1, rootMargin: "-10% 0px -20%" });
  observer.observe(button.value);
});

onUnmounted(() => {
  observer?.disconnect();
  clearTimeout(labelTimer);
});

// Sends a copy of the disc to the dock; resolves straight away if it can't
const flyToDock = () => {
  const target = document.getElementById(DOCK_ID);
  if (!target || prefersReducedMotion()) return Promise.resolve();

  const from = disc.value.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const x = to.left + to.width / 2 - (from.left + from.width / 2);
  const y = to.top + to.height / 2 - (from.top + from.height / 2);

  const copy = disc.value.cloneNode(true);
  Object.assign(copy.style, { position: "fixed", left: `${from.left}px`, top: `${from.top}px`, zIndex: 60, pointerEvents: "none" });
  document.body.append(copy);

  return copy
    .animate(
      [
        { transform: "none", opacity: 1 },
        { transform: `translate(${x * 0.35}px, ${y * 0.35 - 70}px) scale(1.35)`, opacity: 1, offset: 0.4 },
        { transform: `translate(${x}px, ${y}px) scale(0.7)`, opacity: 0.2 },
      ],
      { duration: 750, easing: "ease-in-out" },
    )
    .finished.catch(() => {})
    .finally(() => copy.remove());
};

const onClick = async () => {
  if (isFound.value || flying.value) return;
  showLabel.value = false;
  flying.value = true;
  await flyToDock();
  collect(props.track);
  flying.value = false;
};
</script>

<template>
  <button
    ref="button"
    type="button"
    class="track"
    :class="{ 'is-found': isFound || flying, 'is-pulsing': inView && !isFound && !flying, 'show-label': showLabel }"
    :data-side-b-track="track"
    :aria-label="label"
    :aria-disabled="isFound || undefined"
    @click="onClick">
    <span class="track-ring"></span>
    <svg ref="disc" class="track-disc" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
      <circle cx="16" cy="16" r="15.5" fill="#0d0d0e" stroke="#fff" stroke-opacity=".3" />
      <path d="M5.500 16A10.500 10.500 0 0 1 16 5.500M26.500 16A10.500 10.500 0 0 1 16 26.500M9 16a7 7 0 0 1 7-7M23 16a7 7 0 0 1-7 7" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.200" stroke-linecap="round" />
      <circle class="track-centre" cx="16" cy="16" r="4.200" />
      <circle cx="16" cy="16" r="1.100" fill="#0d0d0e" />
    </svg>
    <span class="track-label" aria-hidden="true">{{ name }}</span>
  </button>
</template>

<style scoped>
.track {
  position: absolute;
  inset-inline-start: 100%;
  top: 50%;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-top: -22px;
  margin-inline-start: 2px;
  border-radius: 50%;
}

.track-disc {
  transition: transform 0.25s ease-out, opacity 0.4s ease-out;
}

.track-centre {
  fill: #22d3ee;
  transition: fill 0.4s ease-out;
}

.track-ring {
  position: absolute;
  inset: 5px;
  border: 1.5px solid #0891b2;
  border-radius: 50%;
  opacity: 0.6;
}

:global(.dark .track-ring) {
  border-color: #22d3ee;
}

.is-pulsing .track-ring {
  animation: track-pulse 2.6s ease-out infinite;
}

.is-found {
  cursor: default;
}

.is-found .track-ring {
  opacity: 0;
}

.is-found .track-disc {
  opacity: 0.5;
}

.is-found .track-centre {
  fill: #a3a3a3;
}

/* Under the disc on small screens, beside it where there is room */
.track-label {
  position: absolute;
  top: 100%;
  padding: 2px 8px;
  border-radius: 999px;
  background: #171717;
  color: #f5f5f5;
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
  opacity: 0;
  transform: translateY(-8px);
  pointer-events: none;
  transition: opacity 0.35s ease-out, transform 0.35s ease-out;
}

:global(.dark .track-label) {
  background: #f5f5f5;
  color: #171717;
}

.show-label .track-label,
.track:focus-visible .track-label {
  opacity: 1;
  transform: none;
}

@media (hover: hover) {
  .track:hover .track-label {
    opacity: 1;
    transform: none;
  }
  .track:not(.is-found):hover .track-disc {
    transform: scale(1.12);
  }
}

@media (min-width: 1024px) {
  .track {
    margin-inline-start: 12px;
  }
  .track-label {
    top: auto;
    inset-inline-start: 100%;
    margin-inline-start: 4px;
    transform: translateX(var(--label-shift, -10px));
  }
  [dir="rtl"] .track {
    --label-shift: 10px;
  }
}

@keyframes track-pulse {
  0% {
    opacity: 0.8;
    transform: scale(0.9);
  }
  70%,
  100% {
    opacity: 0;
    transform: scale(1.35);
  }
}
</style>
