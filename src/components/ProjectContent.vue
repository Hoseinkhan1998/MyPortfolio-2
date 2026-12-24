<script setup>
import { useI18n } from 'vue-i18n';

defineProps({ project: { type: Object, required: true } });
const { t } = useI18n();
</script>

<template>
  <img :src="'/images/' + project.img" alt="" loading="lazy" class="w-full aspect-[2/1] object-cover object-top" />
  <div class="p-5 relative z-10 flex flex-col gap-4 grow">
    <div class="flex items-center justify-between gap-3">
      <h3 class="font-bold text-lg"><bdi>{{ project.name }}</bdi></h3>
      <span v-if="project.inDevelopment" class="rounded-full px-3 py-1 text-xs club-badge bg-amber-100 text-amber-950 dark:bg-amber-300/15 dark:text-amber-200">{{ t('projects.developing') }}</span>
      <a v-else :href="project.link" target="_blank" rel="noopener noreferrer"
        :aria-label="t('projects.visit') + ' ' + project.name"
        class="text-sm font-semibold shrink-0 club-link underline underline-offset-4 py-1">
        {{ t('projects.visit') }} <span aria-hidden="true">↗</span>
      </a>
    </div>
    <p class="text-sm leading-7 grow">{{ t('projects.items.' + project.id) }}</p>
    <div class="flex flex-wrap gap-2">
      <bdi v-for="skill in project.skills" :key="skill" class="text-xs px-2 py-1 rounded club-chip bg-black/5 dark:bg-white/10">{{ skill }}</bdi>
    </div>
  </div>
</template>
