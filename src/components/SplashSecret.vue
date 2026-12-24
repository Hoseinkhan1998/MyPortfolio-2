<script setup>
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { isSplashOn } from "../composables/useSplash";
import { hasFinePointer } from "../composables/useMotion";

const { t } = useI18n();
const finePointer = hasFinePointer();
const keys = ["press", "ctrl", "shift", "F"];
const activeWord = ref(-1);
</script>

<template>
  <button
    type="button"
    class="secret mt-6 min-h-[48px] w-full flex items-center justify-center gap-2 rounded-lg font-mono text-xs md:text-sm font-bold tracking-widest hover:bg-purple-950/20"
    :class="{ 'is-on': isSplashOn || !finePointer }"
    :aria-label="t('sideB.splash')"
    :aria-pressed="isSplashOn"
    @mouseleave="activeWord = -1"
    @click="isSplashOn = !isSplashOn">
    <template v-if="finePointer">
      <span v-for="(word, index) in keys" :key="word" class="word" :class="{ 'is-lit': activeWord === index }" @mouseenter="activeWord = index">{{ word }}</span>
    </template>
    <span v-else class="word" :class="{ 'is-lit': isSplashOn }">{{ t(isSplashOn ? 'sideB.splashStop' : 'sideB.splashTouch') }}</span>
  </button>
</template>

<style scoped>
.word {
  padding: 4px 10px;
  border: 1px solid transparent;
  border-radius: 6px;
  color: rgb(216 180 254);
  opacity: 0;
  transition: opacity 0.6s ease-out, background-color 0.6s ease-out;
}

.is-on .word,
.secret:focus-visible .word {
  opacity: 0.75;
}

.secret .word.is-lit {
  opacity: 1;
  border-color: rgb(168 85 247 / 0.5);
  background: rgb(88 28 135 / 0.4);
}
</style>
