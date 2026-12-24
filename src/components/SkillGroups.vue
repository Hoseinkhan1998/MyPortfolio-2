<script setup>
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const groups = {
  state: ["Pinia", "TanStack Query", "SWR", "VueUse", "Vue Router", "React Router", "Inertia.js", "Vue I18n"],
  data: ["Node.js", "Supabase", "PostgreSQL", "Row-Level Security", "Supabase Realtime", "REST APIs", "Socket.IO", "OpenAI API", "Telegram Bot API", "MQTT", "PeerJS"],
  ui: ["Radix UI", "PrimeVue", "Syncfusion", "daisyUI", "React Hook Form", "Zod", "dnd-kit", "vue-draggable-next", "CKEditor"],
  charts: ["ECharts", "Chart.js", "FullCalendar", "Vue Tree Chart", "React Flow", "GSAP", "Three.js", "Moment.js", "moment-jalaali"],
  tools: ["Vitest", "React Testing Library", "Vite", "VS Code", "ESLint", "Web3Forms"],
};
</script>

<template>
  <dl class="col-span-full w-full max-w-5xl mx-auto px-6 mb-8">
    <div v-for="(skills, group) in groups" :key="group" v-beat class="grid md:grid-cols-4 gap-3 py-5 hairline-row">
      <dt class="font-semibold club-label">{{ t('skills.' + group) }}</dt>
      <dd class="md:col-span-3 flex flex-wrap gap-2">
        <bdi v-for="skill in skills" :key="skill" class="club-chip text-sm py-1 px-3 rounded-md bg-black/5 dark:bg-white/10">{{ skill }}</bdi>
      </dd>
    </div>
  </dl>
</template>
