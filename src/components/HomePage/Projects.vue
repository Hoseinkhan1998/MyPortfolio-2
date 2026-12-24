<script setup>
import RepositoriesLink from "../RepositoriesLink.vue";
import { projects } from "../../projects";
import ProjectContent from "../ProjectContent.vue";
import { ref, onMounted, onUnmounted } from "vue";
import Divider from "../Divider.vue";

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

const handleScroll = () => {
  const cards = document.querySelectorAll(".project-card");

  cards.forEach((card, index) => {
    const rect = card.getBoundingClientRect();

    if (rect.top < window.innerHeight * 0.82 && rect.bottom > 0 && !sectionVisibility.value[index]) {
      sectionVisibility.value[index] = true;
    }
  });
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
  handleScroll(); // بررسی اولیه
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});

const sectionVisibility = ref(projects.map(() => false));
</script>

<template>
  <div class="grid grid-cols-12">
    <div
      class="col-span-full mt-20 flex justify-center"
      :class="{ 'nightclub-mode': activeTheme }"
      :style="activeTheme ? { '--glow-intensity': glowIntensity, '--theme-rgb': getThemeColor() } : {}">
      <div class="container relative z-10">
        <div
          v-for="(project, index) in projects"
          :key="project.id"
          class="project-card flex flex-col w-full rounded-[10px] bg-neutral-300 shadow-lg shadow-neutral-400 dark:shadow-neutral-800 dark:bg-neutral-800 relative overflow-hidden"
          :class="[
            index % 2 === 0 ? 'project-card-right' : 'project-card-left',
            sectionVisibility[index] ? 'project-card-visible' : '',
            activeTheme ? 'nightclub-project-border' : '',
          ]">
          <div v-if="activeTheme" class="scanlines pointer-events-none"></div>

          <ProjectContent :project="project" />
        </div>
      </div>
    </div>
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
.project-card {
  opacity: 0;
  transition:
    opacity 0.9s ease,
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: opacity, transform;
}

.project-card-right {
  transform: translateX(160px);
}

.project-card-left {
  transform: translateX(-160px);
}

.project-card-visible {
  opacity: 1;
  transform: translateX(0);
}

.container {
  display: grid;
  grid-template-columns: 45% 45%;
  justify-content: center;
  gap: 40px;
}


@media only screen and (max-width: 800px) {
  .container {
    display: flex;
    flex-direction: column;
  }

  .project-card-right,
  .project-card-left {
    transform: translateY(40px);
  }

  .project-card-visible {
    transform: translateY(0);
  }
}

@media only screen and (max-width: 1024px) and (min-width: 800px) {
    .container {
    display: flex;
    padding: 0 10%;
    flex-direction: column;
  }
}

/* ========================================= */
/* Nightclub Mode: Holographic CRT Monitors  */
/* ========================================= */

.nightclub-mode .project-card {
  background-color: rgb(15, 15, 15) !important;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.7) !important;
  border: none !important;
}

.nightclub-mode .scanlines {
  position: absolute;
  inset: 0;
  background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.04), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.04));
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
  border-radius: 10px;
  padding: 4px;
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
