<script setup>
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
</script>

<template>
  <div class="col-span-full text-center mt-14 px-4">
    <p class="text-sm opacity-80">{{ t('projects.more') }}</p>
    <a class="club-link inline-flex items-center gap-2 mt-3 font-semibold underline underline-offset-4"
       href="https://github.com/Hoseinkhan1998?tab=repositories" target="_blank" rel="noopener noreferrer">
      {{ t('projects.repos') }} <span aria-hidden="true">↗</span>
    </a>
  </div>
</template>
