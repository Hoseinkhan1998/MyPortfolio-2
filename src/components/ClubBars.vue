<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { BAR_COUNT, setBars } from "../composables/useBeat";

const bars = ref([]);

onMounted(() => setBars(bars.value));
onUnmounted(() => setBars([]));
</script>

<template>
  <div class="absolute inset-0 flex justify-between gap-[3px] overflow-hidden px-1 opacity-20 pointer-events-none" aria-hidden="true">
    <div
      v-for="index in BAR_COUNT"
      :key="index"
      ref="bars"
      class="flex-1 origin-bottom rounded-t-sm bg-gradient-to-t from-violet-600 via-blue-500 to-cyan-400"
      style="transform: scaleY(0)"></div>
  </div>
</template>
