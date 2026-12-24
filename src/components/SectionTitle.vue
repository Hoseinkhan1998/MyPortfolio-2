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
        v-beat
        :id="headingId"
        :dir="isClub ? 'ltr' : undefined"
        :class="[
          'uppercase py-3 font-semibold',
          isClub
            ? 'club-title club-pulse px-4 sm:px-6 md:px-14 lg:px-16 text-[13px] sm:text-[15px] md:text-xl tracking-wide md:tracking-widest whitespace-nowrap'
            : 'px-8 sm:px-14 lg:px-16 text-xl transition-all duration-500 border-[6px] border-neutral-900 dark:border-neutral-100 border-solid',
        ]">
        {{ isClub ? sysTitle : title }}
      </h2>
      <SideBTrack v-if="!activeTheme" :track="track" />
    </div>
  </div>
</template>
