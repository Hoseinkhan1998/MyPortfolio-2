<script setup>
import { useI18n } from "vue-i18n";
import SectionTitle from "./SectionTitle.vue";

const { t } = useI18n();
const jobs = [
  { id: "faranama", start: "2025-05" },
  { id: "canGrow", start: "2023-06", end: "2025-04" },
  { id: "freelance", start: "2022-06", end: "2023-05" },
];
</script>

<template>
  <section id="experience" class="col-span-full w-full max-w-5xl mx-auto px-6 mb-24" aria-labelledby="career-heading">
    <SectionTitle track="experience" heading-id="career-heading" class="mb-12" :title="t('career.title')" :sys-title="t('career.sysTitle')" />
    <article v-for="job in jobs" :key="job.id" v-beat class="career-row hairline-row">
      <div>
        <p class="font-semibold club-date">
          <time :datetime="job.start">{{ t('career.' + job.id + '.start') }}</time>
          {{ t('career.until') }}
          <time :datetime="job.end">{{ t('career.' + job.id + '.end') }}</time>
        </p>
        <p class="text-sm opacity-75 mt-1">{{ t('career.' + job.id + '.location') }}</p>
      </div>
      <div>
        <h3 class="font-bold text-xl">{{ t('career.' + job.id + '.company') }}</h3>
        <p class="font-medium mt-1 club-label">{{ t('career.role') }}</p>
        <p class="mt-3 leading-7 opacity-90">{{ t('career.' + job.id + '.detail') }}</p>
      </div>
    </article>
    <div v-beat class="career-row hairline-row">
      <h3 class="font-semibold club-date">{{ t('career.education') }}</h3>
      <p>{{ t('career.degree') }}</p>
    </div>
  </section>
</template>

<style scoped>
.career-row {
  display: grid;
  gap: 1rem;
  padding-block: 1.65rem;
}
@media (min-width: 768px) {
  .career-row { grid-template-columns: 30% 1fr; }
}
</style>
