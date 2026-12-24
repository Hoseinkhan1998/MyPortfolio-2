<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import SideBRecord from "./SideBRecord.vue";
import { useClubMedia } from "../composables/useClubMedia";
import { prefersReducedMotion } from "../composables/useMotion";
import { DOCK_ID } from "../composables/useSideB";

/* The opening act: fills the wait while the videos arrive, then drops the needle. */
const props = defineProps({ stage: String });
const emit = defineEmits(["ready", "tap"]);

const { t, tm, rt } = useI18n();
const { areVideosReady, progress, isStalled } = useClubMedia();

const LINE_TIME = 2600;
const ARM_IN = 24.4; // degrees from the rest to the first groove

const isStill = prefersReducedMotion();
const record = ref(null);
const tapButton = ref(null);
const shown = ref(props.stage === "waiting" ? 0 : 1);
const line = ref(0);
const isDown = ref(props.stage === "intro");
const status = ref("");

const lines = computed(() => tm("sideB.wait").map((message) => rt(message)));
const text = computed(() => {
  if (props.stage === "blocked") return "";
  if (isStalled.value && !areVideosReady.value) return t("sideB.waitSlow");
  return lines.value[line.value % lines.value.length];
});
const armAngle = computed(() => (isStill ? (isDown.value ? ARM_IN : 0) : ARM_IN * (0.1 + 0.9 * shown.value)));

let frame = 0;
let last = 0;
let startedAt = 0;
let lineTimer = 0;
let dropTimer = 0;
let statusTimer = 0;
let spin = null;

const tick = (now) => {
  frame = requestAnimationFrame(tick);
  startedAt ||= now;
  const elapsed = Math.min(now - (last || now), 100) / 1000;
  last = now;

  // Eases towards the real progress and only ever forwards
  const target = Math.max(shown.value, areVideosReady.value ? 1 : progress.value);
  const next = shown.value + (target - shown.value) * (1 - Math.exp(-3.5 * elapsed));
  shown.value = target - next < 0.002 ? target : next;

  if (spin) spin.playbackRate = Math.min(0.15 + (now - startedAt) / 2600, 1);
  if (props.stage === "waiting" && areVideosReady.value && shown.value === 1 && !isDown.value) dropNeedle();
};

const dropNeedle = () => {
  isDown.value = true;
  clearTimeout(statusTimer);
  status.value = t("sideB.waitReady");
  dropTimer = setTimeout(() => emit("ready"), isStill ? 0 : 650);
};

onMounted(() => {
  // Set after the live region exists, or it goes unannounced
  if (props.stage === "waiting") statusTimer = setTimeout(() => (status.value = t("sideB.waitStart")), 150);
  if (!isStill) {
    // Grows out of the record in the corner
    const from = document.getElementById(DOCK_ID)?.getBoundingClientRect();
    const to = record.value.getBoundingClientRect();
    if (from && to.width) {
      const x = from.left + from.width / 2 - to.left - to.width / 2;
      const y = from.top + from.height / 2 - to.top - to.height / 2;
      record.value.animate([{ transform: `translate(${x}px, ${y}px) scale(${from.width / to.width})` }, { transform: "none" }], {
        duration: 900,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      });
    }
    spin = record.value.querySelector(".record-spin")?.getAnimations()[0];
  }
  frame = requestAnimationFrame(tick);
  lineTimer = setInterval(() => (line.value += 1), LINE_TIME);
});

onUnmounted(() => {
  cancelAnimationFrame(frame);
  clearInterval(lineTimer);
  clearTimeout(dropTimer);
  clearTimeout(statusTimer);
});

watch(
  () => props.stage,
  (stage) => {
    if (stage === "intro") isDown.value = true;
    if (stage === "blocked") {
      isDown.value = false;
      status.value = "";
    }
  },
);
watch(tapButton, (button) => button?.focus({ preventScroll: true }));
</script>

<template>
  <div class="stage">
    <div class="deck">
      <div ref="record" class="disc">
        <SideBRecord :fill="shown" spinning />
      </div>
      <svg class="arm" viewBox="0 0 130 100" aria-hidden="true">
        <circle cx="112" cy="10" r="7.500" fill="#17171c" stroke="#fff" stroke-opacity=".2" stroke-width=".6" />
        <g class="arm-lift" :class="{ 'is-down': isDown }">
          <g :transform="`rotate(${armAngle} 112 10)`" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M112 2v52l-2 6" stroke="#c9ced8" stroke-width="1.800" />
            <path d="M112 -1v5" stroke="#6b7280" stroke-width="5" />
            <path d="M110.300 59l-1.600 8" stroke="#f3f4f6" stroke-width="4" stroke-linecap="butt" />
            <circle cx="109" cy="67.500" r=".9" fill="#22d3ee" />
          </g>
        </g>
        <circle cx="112" cy="10" r="3" fill="#8b909c" />
      </svg>
      <button v-if="stage === 'blocked'" ref="tapButton" type="button" class="tap" :aria-label="t('sideB.waitTap')" @click="emit('tap')"></button>
    </div>

    <div class="line" aria-hidden="true">
      <strong v-if="stage === 'blocked'" class="text-lg pointer-events-none">{{ t('sideB.waitTap') }}</strong>
      <Transition v-else name="line" mode="out-in">
        <p :key="text">{{ text }}</p>
      </Transition>
    </div>
    <p class="sr-only" role="status">{{ status }}</p>
  </div>
</template>

<style scoped>
.stage {
  position: fixed;
  inset: 0;
  z-index: 205;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(20px, 5vh, 44px);
  overflow: hidden;
  background: radial-gradient(circle at 50% 42%, #14143a, #07070f 62%);
  color: #f2fbff;
}

/* A little left of centre, so the record and its arm balance as one */
.deck {
  --size: min(64vw, 46vh, 400px);
  position: relative;
  flex: none;
  width: var(--size);
  height: var(--size);
  translate: -7% 0;
}

.disc {
  border-radius: 50%;
  box-shadow: 0 0 70px rgb(59 130 246 / 0.28), 0 24px 60px rgb(0 0 0 / 0.6);
}

.arm {
  position: absolute;
  inset: 0 auto auto 0;
  width: 130%;
  overflow: visible;
  pointer-events: none;
}

.arm-lift {
  transform: translate(0, -2.5px);
  filter: drop-shadow(-3px 6px 2px rgb(0 0 0 / 0.55));
  transition: transform 0.45s ease-in, filter 0.45s ease-in;
}

.arm-lift.is-down {
  transform: none;
  filter: drop-shadow(-0.5px 1px 0.5px rgb(0 0 0 / 0.7));
}

.tap {
  position: absolute;
  inset: 0;
  border-radius: 50%;
}

.tap:focus-visible {
  outline: 3px solid #22d3ee;
  outline-offset: 8px;
}

.line {
  display: grid;
  place-items: center;
  min-height: 3.5rem;
  max-width: min(24rem, calc(100vw - 48px));
  text-align: center;
  text-wrap: balance;
  line-height: 1.75;
}

.line-enter-active,
.line-leave-active {
  transition: opacity 0.35s ease-out, transform 0.35s ease-out;
}

.line-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.line-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
