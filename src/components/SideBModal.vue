<script setup>
import { computed, nextTick, onUnmounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import SideBRecord from "./SideBRecord.vue";
import { DOCK_ID, TRACK_TITLES, TRACKS, useSideB } from "../composables/useSideB";
import { hasFinePointer } from "../composables/useMotion";

const props = defineProps({ open: Boolean });
const emit = defineEmits(["close", "play", "goto"]);

const { t, n } = useI18n();
const { found, isUnlocked, nextTrack } = useSideB();

const dialog = ref(null);
const primary = ref(null);
const finePointer = hasFinePointer();
const counts = computed(() => ({ n: n(found.value.length), total: n(TRACKS.length) }));

let opener = null;

const lockScroll = () => {
  const scrollbar = window.innerWidth - document.documentElement.clientWidth;
  document.documentElement.style.overflow = "hidden";
  document.body.style.paddingInlineEnd = `${scrollbar}px`;
};
const unlockScroll = () => {
  document.documentElement.style.overflow = "";
  document.body.style.paddingInlineEnd = "";
};

watch(
  () => props.open,
  async (open) => {
    if (!open) return unlockScroll();
    opener = document.activeElement;
    lockScroll();
    await nextTick();
    dialog.value?.showModal();
    primary.value?.focus({ preventScroll: true });
  },
  { immediate: true },
);

// The control that opened the dialog may have gone with its bubble
const returnFocus = () => {
  if (props.open || document.activeElement !== document.body) return;
  const target = opener?.isConnected && opener !== document.body ? opener : document.getElementById(DOCK_ID);
  target?.focus({ preventScroll: true });
};

const trapTab = (event) => {
  const controls = [...dialog.value.querySelectorAll("button")];
  const edge = event.shiftKey ? controls[0] : controls.at(-1);
  if (document.activeElement !== edge) return;
  event.preventDefault();
  (event.shiftKey ? controls.at(-1) : controls[0]).focus();
};

onUnmounted(unlockScroll);
</script>

<template>
  <Transition name="side-b" appear @after-leave="returnFocus">
    <dialog
      v-if="open"
      ref="dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="side-b-title"
      class="side-b"
      @cancel.prevent="emit('close')"
      @keydown.esc.stop.prevent="emit('close')"
      @keydown.tab="trapTab"
      @click.self="emit('close')">
      <div class="surface-card side-b-panel">
        <div class="side-b-body">
          <SideBRecord :found="found" class="md:row-span-2 md:self-center" />

          <header class="self-center md:self-auto pe-10">
            <h2 id="side-b-title" class="text-2xl md:text-3xl font-bold">{{ t(isUnlocked ? 'sideB.readyTitle' : 'sideB.title') }}</h2>
            <p class="mt-1 text-sm opacity-75">{{ t('sideB.progressLong', counts) }}</p>
          </header>

          <div class="col-span-2 md:col-span-1">
            <template v-if="isUnlocked">
              <p class="leading-7">{{ t('sideB.readyText') }}</p>
              <p class="mt-3 text-sm leading-6 opacity-75">{{ t(finePointer ? 'sideB.stopHintMouse' : 'sideB.stopHintTouch') }}</p>
            </template>
            <template v-else>
              <p class="text-sm leading-6 opacity-90">{{ t('sideB.intro') }}</p>
              <ol class="mt-3">
                <li v-for="(track, index) in TRACKS" :key="track" class="hairline-row">
                  <component
                    :is="found.includes(track) ? 'div' : 'button'"
                    :type="found.includes(track) ? undefined : 'button'"
                    class="track-row"
                    @click="found.includes(track) || emit('goto', track)">
                    <span class="w-5 text-start opacity-60 tabular-nums">{{ n(index + 1) }}</span>
                    <span class="grow text-start font-medium">{{ t(TRACK_TITLES[track]) }}</span>
                    <span v-if="found.includes(track)" class="flex items-center gap-1.5 text-sm">
                      <svg viewBox="0 0 24 24" class="size-4 text-cyan-700 dark:text-cyan-400" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 13 4 4L19 7" /></svg>
                      {{ t('sideB.found') }}
                    </span>
                    <span v-else class="text-sm underline underline-offset-4 opacity-75">{{ t('sideB.find') }}</span>
                  </component>
                </li>
              </ol>
            </template>

            <div class="mt-6 flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-1">
              <button ref="primary" type="button" class="side-b-primary" @click="isUnlocked ? emit('play') : emit('goto', nextTrack)">
                {{ t(isUnlocked ? 'sideB.drop' : 'sideB.findNext') }}
              </button>
              <button type="button" class="side-b-secondary" @click="emit(isUnlocked ? 'close' : 'play')">
                {{ t(isUnlocked ? 'sideB.notNow' : 'sideB.playAnyway') }}
              </button>
            </div>
          </div>
        </div>
        <button type="button" class="side-b-close" :aria-label="t('sideB.close')" @click="emit('close')">
          <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
      </div>
    </dialog>
  </Transition>
</template>

<style scoped>
.side-b {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  overflow: hidden;
  background: rgb(0 0 0 / 0.72);
  color: #171717;
}

:global(.dark .side-b) {
  color: #f5f5f5;
}

.side-b::backdrop {
  background: transparent;
}

.side-b-panel {
  display: flex;
  width: 100%;
  max-height: calc(100% - 24px);
  border-end-start-radius: 0;
  border-end-end-radius: 0;
  overflow: hidden;
}

.side-b-body {
  display: grid;
  grid-template-columns: 76px 1fr;
  gap: 20px;
  width: 100%;
  padding: 24px 20px calc(20px + env(safe-area-inset-bottom));
  overflow-y: auto;
  overscroll-behavior: contain;
}

.track-row {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 46px;
}

button.track-row:hover {
  background: rgb(127 127 127 / 0.1);
}

.side-b-primary {
  min-height: 48px;
  padding-inline: 28px;
  border-radius: 999px;
  background: #171717;
  color: #fafafa;
  font-weight: 600;
  transition: opacity 0.2s ease-out;
}

:global(.dark .side-b-primary) {
  background: #f5f5f5;
  color: #171717;
}

.side-b-primary:hover {
  opacity: 0.86;
}

.side-b-secondary {
  min-height: 44px;
  font-size: 14px;
  opacity: 0.75;
}

.side-b-secondary:hover {
  opacity: 1;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.side-b-close {
  position: absolute;
  top: 8px;
  inset-inline-end: 8px;
  z-index: 12;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  opacity: 0.7;
}

.side-b-close:hover {
  opacity: 1;
}

@media (min-width: 768px) {
  .side-b {
    align-items: center;
    padding: 24px;
  }
  .side-b-panel {
    max-width: 760px;
    max-height: 100%;
    border-radius: 1.5rem;
  }
  .side-b-body {
    grid-template-columns: 220px 1fr;
    gap: 20px 44px;
    padding: 44px;
  }
}

.side-b-enter-active,
.side-b-leave-active {
  transition: opacity 0.25s ease-out;
}

.side-b-enter-active .side-b-panel,
.side-b-leave-active .side-b-panel {
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.side-b-enter-from,
.side-b-leave-to {
  opacity: 0;
}

.side-b-enter-from .side-b-panel,
.side-b-leave-to .side-b-panel {
  transform: translateY(28px);
}
</style>
