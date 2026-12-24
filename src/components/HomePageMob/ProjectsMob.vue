<script setup>
import RepositoriesLink from "../RepositoriesLink.vue";
import { projects } from "../../projects";
import ProjectContent from "../ProjectContent.vue";
import { ref, onMounted, onUnmounted } from "vue";
import Divider from "../Divider.vue";
import ClubFrame from "../ClubFrame.vue";
import SectionTitle from "../SectionTitle.vue";
import { useI18n } from "vue-i18n";

const props = defineProps({
  activeTheme: String,
});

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
    <SectionTitle track="projects" :title="t('projects.title')" :sys-title="t('projects.sysTitle')" />

    <!-- Project Cards Grid -->
    <div
      class="col-span-full mt-14 flex justify-center px-4 w-full">
      <div class="w-full max-w-md md:max-w-4xl md:px-4 grid gap-8 md:gap-6 md:grid-cols-2 relative z-10">
        <div
          v-for="(project, index) in projects"
          :key="project.id"
          :ref="(el) => { if (el) cardRefs[index] = el; }"
          class="mobile-project-card surface-card surface-card-lift w-full overflow-hidden flex flex-col"
          :class="[
            sectionVisibility[index] ? 'card-visible' : 'card-hidden',
            activeTheme ? 'surface-card-club' : '',
          ]">
          <ClubFrame v-if="activeTheme" />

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
  transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), translate 0.3s ease-out, box-shadow 0.3s ease-out;
}

.card-hidden {
  opacity: 0;
  transform: translateY(35px);
}

.card-visible {
  opacity: 1;
  transform: translateY(0);
}
</style>
