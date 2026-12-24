<script setup>
import RepositoriesLink from "../RepositoriesLink.vue";
import { projects } from "../../projects";
import ProjectContent from "../ProjectContent.vue";
import { ref, onMounted, onUnmounted } from "vue";
import Divider from "../Divider.vue";
import { useI18n } from "vue-i18n";

const props = defineProps({
  activeTheme: String,
  glowIntensity: Number,
});

const getThemeColor = () => {
  if (props.activeTheme === "techno") return "6, 182, 212";
  if (props.activeTheme === "viking") return "220, 38, 38";
  if (props.activeTheme === "happy") return "236, 72, 153";
  return "255, 255, 255";
};

const { t } = useI18n();

const sectionVisibility = ref(Array(projects.length).fill(false));
const cardRefs = ref([]);
let observer;

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        const idx = cardRefs.value.indexOf(target);
        if (idx !== -1 && isIntersecting) {
          sectionVisibility.value[idx] = true;
          observer.unobserve(target);
        }
      });
    },
    { threshold: 0.15 }
  );

  cardRefs.value.forEach((el) => {
    if (el) observer.observe(el);
  });
});

onUnmounted(() => {
  if (observer) observer.disconnect();
});
</script>

<template>
  <div class="grid grid-cols-12">
    <!-- Header Title -->
    <div class="col-span-full flex justify-center">
      <div
        :class="[
          'uppercase px-14 py-3 text-xl font-semibold transition-all duration-500',
          activeTheme
            ? 'border-2 border-current animate-neon-chroma font-mono tracking-widest text-white shadow-[0_0_20px_currentColor]'
            : 'border-[6px] border-neutral-900 dark:border-neutral-100 border-solid',
        ]">
        {{ activeTheme ? t('projects.sysTitle') : t('projects.title') }}
      </div>
    </div>

    <!-- Project Cards Grid -->
    <div
      class="col-span-full mt-14 flex justify-center px-4 w-full"
      :class="{ 'nightclub-mode': activeTheme }"
      :style="activeTheme ? { '--glow-intensity': glowIntensity, '--theme-rgb': getThemeColor() } : {}">
      <div class="w-full max-w-md flex flex-col gap-8 relative z-10">
        <div
          v-for="(project, index) in projects"
          :key="project.id"
          :ref="(el) => { if (el) cardRefs[index] = el; }"
          class="mobile-project-card w-full rounded-2xl overflow-hidden bg-neutral-300/80 dark:bg-neutral-900/90 border border-neutral-400/50 dark:border-neutral-800 shadow-lg shadow-neutral-400/40 dark:shadow-neutral-950/80 flex flex-col"
          :class="[
            sectionVisibility[index] ? 'card-visible' : 'card-hidden',
            activeTheme ? 'nightclub-project-border' : '',
          ]">
          <div v-if="activeTheme" class="scanlines pointer-events-none"></div>

          <ProjectContent :project="project" />
        </div>
      </div>
    </div>

    <!-- Divider -->
    <RepositoriesLink />
    <div
      class="col-span-full flex justify-center mb-10"
      :class="{
        'font-mono text-cyan-400/90 drop-shadow-[0_0_5px_rgba(6,182,212,0.5)]': activeTheme,
      }">
      <Divider />
    </div>
  </div>
</template>

<style scoped>
.mobile-project-card {
  will-change: transform, opacity;
  transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}

.card-hidden {
  opacity: 0;
  transform: translateY(35px);
}

.card-visible {
  opacity: 1;
  transform: translateY(0);
}

/* ========================================= */
/* Nightclub Mode: Holographic CRT Monitors  */
/* ========================================= */

.nightclub-mode .mobile-project-card {
  background-color: rgb(15, 15, 15) !important;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.8) !important;
  border: 1px solid rgba(var(--theme-rgb), 0.2) !important;
}

.nightclub-mode .scanlines {
  position: absolute;
  inset: 0;
  background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.04), rgba(0, 255, 0, 0.02), rgba(0, 255, 0, 0.04));
  background-size:
    100% 4px,
    3px 100%;
  z-index: 5;
  opacity: calc(0.2 + var(--glow-intensity) * 0.6);
}

@property --border-angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

.nightclub-project-border::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 1rem;
  padding: 3px;
  background: conic-gradient(from var(--border-angle), #ff007f, #00f3ff, #39ff14, #bd00ff, #ffe600, #ff007f);
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  z-index: 20;
  animation: spinProjectBorder 6s linear infinite;
}

@keyframes spinProjectBorder {
  0% {
    --border-angle: 0deg;
  }
  100% {
    --border-angle: 360deg;
  }
}
</style>
