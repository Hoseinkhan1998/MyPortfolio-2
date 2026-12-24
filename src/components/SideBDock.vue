<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import SideBRecord from "./SideBRecord.vue";
import { DOCK_ID, TRACK_TITLES, TRACKS, useSideB } from "../composables/useSideB";
import { prefersReducedMotion } from "../composables/useMotion";

const props = defineProps({
  modalOpen: Boolean,
  stage: String,
});
const emit = defineEmits(["open", "play", "stop", "goto"]);

const { t, n } = useI18n();
const { found, hintSeen, isUnlocked, nextTrack, markHintSeen } = useSideB();

const SHOW_AFTER = 1500;
const HIDE_AFTER = 9000;

const ready = ref(false);
const bubble = ref(null); // "hint" | "progress" | "unlocked"
const record = ref(null);
const isRecordAway = computed(() => props.stage === "waiting" || props.stage === "blocked");
const isHeroOn = ref(false); // below 1024px, while the hero is on screen
const isTeaserOn = computed(() => isHeroOn.value && !hintSeen.value && !found.value.length && !props.modalOpen && !props.stage);

const counts = computed(() => ({ n: n(found.value.length), total: n(TRACKS.length) }));
const label = computed(() => (props.stage ? t("sideB.stopLabel") : t("sideB.open", counts.value)));

let showTimer;
let hideTimer;
let heroObserver;

const hold = () => clearTimeout(hideTimer);
const release = () => {
  hold();
  if (bubble.value) hideTimer = setTimeout(close, HIDE_AFTER);
};
const open = (kind) => {
  bubble.value = kind;
  release();
};
const close = () => {
  hold();
  bubble.value = null;
};
// Keep the bubble while focus only moves between its own controls
const onFocusOut = (event) => {
  if (!event.currentTarget.contains(event.relatedTarget)) release();
};

const act = (event, ...args) => {
  close();
  emit(event, ...args);
};

const showHint = () => {
  if (props.modalOpen || props.stage) return;
  heroObserver?.disconnect();
  if (hintSeen.value || found.value.length) return;
  open("hint");
  markHintSeen();
};

onMounted(() => {
  showTimer = setTimeout(() => {
    ready.value = true;
    if (hintSeen.value) return;
    const hero = document.querySelector("[data-hero]");
    if (!hero) return showHint();
    // Phones and tablets: the bubble would cover the hero, so it waits until the hero has gone
    heroObserver = new IntersectionObserver(
      ([entry]) => {
        isHeroOn.value = entry.isIntersecting;
        if (!entry.isIntersecting) showHint();
      },
      { rootMargin: "-80px 0px 0px" },
    );
    heroObserver.observe(hero);
  }, SHOW_AFTER);
});

onUnmounted(() => {
  clearTimeout(showTimer);
  heroObserver?.disconnect();
  hold();
});

watch(found, () => {
  ready.value = true;
  open(isUnlocked.value ? "unlocked" : "progress");
  if (!prefersReducedMotion()) {
    record.value?.animate([{ transform: "none" }, { transform: "scale(1.12)" }, { transform: "none" }], { duration: 350, easing: "ease-out" });
  }
});

watch([() => props.modalOpen, () => props.stage], ([modalOpen, stage]) => {
  if (modalOpen || stage) close();
});
</script>

<template>
  <div class="dock" :class="stage ? 'z-[210]' : 'z-40'">
    <div role="status">
      <Transition name="bubble" mode="out-in">
        <div
          v-if="bubble"
          :key="bubble + found.length"
          class="surface-card bubble"
          @pointerenter="hold"
          @pointerleave="release"
          @focusin="hold"
          @focusout="onFocusOut">
          <p class="pe-8 text-sm leading-6">
            <template v-if="bubble === 'hint'">{{ t('sideB.hint') }}</template>
            <strong v-else-if="bubble === 'progress'" class="text-base">{{ t('sideB.progress', counts) }}</strong>
            <template v-else>
              <strong class="block text-base">{{ t('sideB.unlocked') }}</strong>
              {{ t('sideB.soundOn') }}
            </template>
          </p>
          <button v-if="bubble === 'unlocked'" type="button" class="bubble-action" @click="act('play')">{{ t('sideB.play') }}</button>
          <button v-else type="button" class="bubble-action" @click="act('goto', nextTrack)">
            {{ bubble === 'hint' ? t('sideB.hintAction') : t('sideB.next', { section: t(TRACK_TITLES[nextTrack]) }) }}
          </button>
          <button type="button" class="bubble-close" :aria-label="t('sideB.close')" @click="close">
            <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
      </Transition>
    </div>

    <Transition name="dock">
      <button v-if="ready || stage" :id="DOCK_ID" type="button" class="dock-button" :aria-label="label" @click="act(stage ? 'stop' : 'open')">
        <span ref="record" v-beat class="block rounded-full" :class="{ 'club-pulse dock-glow': stage === 'open' }">
          <!-- The record itself is up on the big stage -->
          <span v-if="isRecordAway" class="dock-empty"><span></span></span>
          <SideBRecord v-else :found="found" :spinning="Boolean(stage)" />
        </span>
        <Transition name="bubble">
          <span v-if="stage || isTeaserOn" class="dock-pill" aria-hidden="true">{{ t(stage ? 'sideB.stop' : 'sideB.teaser') }}</span>
        </Transition>
      </button>
    </Transition>
  </div>
</template>

<style scoped>
/* Physical right on purpose: scroll-to-top owns the bottom left in both languages */
.dock {
  position: fixed;
  right: 16px;
  bottom: calc(76px + env(safe-area-inset-bottom));
  width: 52px;
  height: 52px;
}

.dock-button {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  box-shadow: 0 6px 18px rgb(0 0 0 / 0.35);
  transition: scale 0.25s ease-out;
}

.dock-glow {
  --pulse-shadow: 0 0 26px 2px rgb(34 211 238 / 0.65);
}

.dock-empty {
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border: 1px solid rgb(255 255 255 / 0.25);
  border-radius: 50%;
  background: rgb(10 10 11 / 0.9);
}
.dock-empty span {
  width: 28%;
  aspect-ratio: 1;
  border-radius: 3px;
  background: #f5f5f5;
}

.dock-pill {
  position: absolute;
  top: 50%;
  right: calc(100% + 8px);
  padding: 5px 12px;
  border-radius: 999px;
  background: rgb(10 10 11 / 0.9);
  color: #f5f5f5;
  font-size: 13px;
  line-height: 20px;
  white-space: nowrap;
  translate: 0 -50%;
}

/* A taller target for thumbs */
.dock-pill::after {
  content: "";
  position: absolute;
  inset: -8px;
}

.bubble {
  position: absolute;
  right: 0;
  bottom: calc(100% + 12px);
  width: min(18rem, calc(100vw - 32px));
  padding: 14px 16px 8px;
  color: #171717;
  transform-origin: bottom right;
}

:global(.dark .bubble) {
  color: #f5f5f5;
}

.bubble-action {
  min-height: 44px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.bubble-close {
  position: absolute;
  top: 0;
  inset-inline-end: 0;
  z-index: 12;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  opacity: 0.7;
}

.bubble-close:hover {
  opacity: 1;
}

.bubble-enter-active,
.bubble-leave-active,
.dock-enter-active,
.dock-leave-active {
  transition: opacity 0.3s ease-out, transform 0.3s ease-out;
}

.bubble-enter-from,
.bubble-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.97);
}

.dock-enter-from,
.dock-leave-to {
  opacity: 0;
  transform: translateY(16px);
}

@media (hover: hover) {
  .dock-button:hover {
    scale: 1.06;
  }
}

/* Landscape phones: the hero's social icons use the same corner */
@media (max-width: 1023px) and (max-height: 540px) {
  .dock {
    right: 76px;
  }
}

@media (min-width: 1024px) {
  .dock {
    right: 24px;
    bottom: 24px;
    width: 64px;
    height: 64px;
  }
}
</style>
