<script setup>
import { computed } from "vue";
import SideBTrack from "./SideBTrack.vue";
import { useSideB } from "../composables/useSideB";

const props = defineProps({
  track: { type: String, required: true },
  title: { type: String, required: true },
  sysTitle: String, // shown in club mode, with the club frame
  headingId: String,
});

const { activeTheme } = useSideB();
const isClub = computed(() => Boolean(activeTheme.value && props.sysTitle));
</script>

<template>
  <div class="col-span-full flex justify-center">
    <div class="relative">
      <h2
        :id="headingId"
        :class="[
          'uppercase px-8 sm:px-14 lg:px-16 py-3 text-xl font-semibold transition-all duration-500',
          isClub
            ? 'border-2 border-current animate-neon-chroma font-mono tracking-widest text-white shadow-[0_0_20px_currentColor]'
            : 'border-[6px] border-neutral-900 dark:border-neutral-100 border-solid',
        ]">
        {{ isClub ? sysTitle : title }}
      </h2>
      <SideBTrack v-if="!activeTheme" :track="track" />
    </div>
  </div>
</template>
