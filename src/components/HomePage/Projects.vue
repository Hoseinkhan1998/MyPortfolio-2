<script setup>
import RepositoriesLink from "../RepositoriesLink.vue";
import { projects } from "../../projects";
import ProjectContent from "../ProjectContent.vue";
import { ref, onMounted, onUnmounted } from "vue";
import Divider from "../Divider.vue";
import ClubFrame from "../ClubFrame.vue";

const props = defineProps({
  activeTheme: String,
});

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
  window.addEventListener("scroll", handleScroll, { passive: true });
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
      class="col-span-full mt-20 flex justify-center">
      <div class="container relative z-10">
        <div
          v-for="(project, index) in projects"
          :key="project.id"
          class="project-card flex flex-col surface-card surface-card-lift w-full overflow-hidden"
          :class="[
            index % 2 === 0 ? 'project-card-right' : 'project-card-left',
            sectionVisibility[index] ? 'project-card-visible' : '',
            activeTheme ? 'surface-card-club' : '',
          ]">
          <ClubFrame v-if="activeTheme" />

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
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1),
    translate 0.3s ease-out,
    box-shadow 0.3s ease-out;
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
</style>
