<script setup>
import { defineAsyncComponent, ref, onMounted, onUnmounted } from "vue";
import { useI18n } from "vue-i18n";
import TopSection from "./TopSection.vue";
import Header from "./Header.vue";
import AboutMe from "./AboutMe.vue";
import Experience from "../Experience.vue";
const Skills = defineAsyncComponent(() => import("./Skills.vue"));
const Projects = defineAsyncComponent(() => import("./Projects.vue"));
const ContactMe = defineAsyncComponent(() => import("./ContactMe.vue"));
import Footer from "./Footer.vue";
import HeaderMob from "../HomePageMob/HeaderMob.vue";
import TopSectionMob from "../HomePageMob/TopSectionMob.vue";
import AboutMeMob from "../HomePageMob/AboutMeMob.vue";
const SkillsMob = defineAsyncComponent(() => import("../HomePageMob/SkillsMob.vue"));
const ProjectsMob = defineAsyncComponent(() => import("../HomePageMob/ProjectsMob.vue"));
const ContactMeMob = defineAsyncComponent(() => import("../HomePageMob/ContactMeMob.vue"));
import SectionTitle from "../SectionTitle.vue";
import SideBDock from "../SideBDock.vue";
import RecordStage from "../RecordStage.vue";
import { DOCK_ID, useSideB } from "../../composables/useSideB";
import { useClub } from "../../composables/useClub";
import { prefersReducedMotion, vSilent } from "../../composables/useMotion";
const SideBModal = defineAsyncComponent(() => import("../SideBModal.vue"));

// One-shot timers that are cancelled when the page unmounts
const timers = new Set();
const later = (fn, ms) => {
  const id = setTimeout(() => {
    timers.delete(id);
    fn();
  }, ms);
  timers.add(id);
  return id;
};

const scrollBehavior = () => (prefersReducedMotion() ? "auto" : "smooth");

const desktopQuery = window.matchMedia("(min-width: 1024px)");
const desktop = ref(desktopQuery.matches);
const updateLayout = () => { desktop.value = desktopQuery.matches; };
const currentSection = ref("");

const { t } = useI18n();
function handleDisplay(targetId) {
  const el = document.getElementById(targetId);
  if (el) {
    later(() => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top - 110, behavior: scrollBehavior() });
    }, desktop.value ? 300 : 0);
  } else {
    console.error("Element not found for ID:", targetId);
  }
}

const trackSections = {
  about: ["aboutMe", "aboutMeMob"],
  experience: ["experience", "experience"],
  skills: ["skills", "skillsMob"],
  projects: ["projects", "projectsMob"],
  contact: ["contact", "contactMob"],
};

const goToTrack = (track) => {
  isModalOpen.value = false;
  handleDisplay(trackSections[track][desktop.value ? 0 : 1]);
  // Hand keyboard focus to the track once the page has settled there
  later(() => {
    const current = document.activeElement;
    if (current !== document.body && current?.id !== DOCK_ID) return; // the visitor moved on
    document.querySelector(`[data-side-b-track="${track}"]`)?.focus({ preventScroll: true });
  }, 1000);
};

const props = defineProps({
  isMobile: Boolean,
});

const showScrollToTop = ref(false);

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: scrollBehavior() });
};

let scrollFrame = 0;
const handleScroll = () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollState);
};

const sectionIds = ["aboutMe", "experience", "skills", "projects", "contact", "aboutMeMob", "skillsMob", "projectsMob", "contactMob"];
const updateScrollState = () => {
  scrollFrame = 0;
  const playtableElement = document.getElementById(desktop.value ? "aboutMe" : "aboutMeMob");
  if (playtableElement) {
    const { top } = playtableElement.getBoundingClientRect();
    showScrollToTop.value = window.scrollY > top;
  }
  let found = false;
  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (!el) continue;
    const { top } = el.getBoundingClientRect();
    if (top <= 400 && top + el.offsetHeight > 400) {
      currentSection.value = id;
      found = true;
      break;
    }
  }
  if (!found) {
    currentSection.value = "";
  }
};

// --- Side B: the club ---
const { activeTheme } = useSideB();
const { stage, introVideo, audio, isIntroOn, isIntroShown, isRecordUp, enterClub, beginShow, retryIntro, exitClub, openClub, failIntro, onAudioError } = useClub();
const isModalOpen = ref(false);
const isModalLoaded = ref(false); // fetched on first open, then kept for its transitions

const openModal = () => {
  if (stage.value) return;
  isModalLoaded.value = true;
  isModalOpen.value = true;
};

const handleKeyboardShortcut = (e) => {
  if (e.code === "Escape" && stage.value) {
    e.preventDefault();
    exitClub();
    return;
  }

  if (e.ctrlKey && e.shiftKey && e.code === "KeyD") {
    e.preventDefault();
    openModal();
  }
};

// Must stay synchronous: phones only allow playback that starts inside the tap
const play = () => {
  isModalOpen.value = false;
  enterClub();
};

// --- Lifecycle Hooks ---
onMounted(() => {
  desktopQuery.addEventListener("change", updateLayout);
  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("keydown", handleKeyboardShortcut);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
  window.removeEventListener("keydown", handleKeyboardShortcut);
  timers.forEach(clearTimeout);
  timers.clear();
  if (scrollFrame) cancelAnimationFrame(scrollFrame);
  desktopQuery.removeEventListener("change", updateLayout);
});
</script>

<template>
  <audio ref="audio" class="hidden" loop preload="none" @error="onAudioError"></audio>

  <template v-if="activeTheme">
    <div v-beat class="club-side club-pulse" aria-hidden="true"></div>
    <div v-beat class="club-side club-side-end club-pulse" aria-hidden="true"></div>
  </template>

  <div
    :inert="isIntroOn || undefined"
    :class="[
      'grid grid-cols-12 transition-colors duration-1000 relative z-20 overflow-x-clip',
      activeTheme ? 'bg-black/90 text-white' : 'bg-neutral-200 text-neutral-900 dark:text-neutral-100 dark:bg-black',
    ]">
    <div v-if="desktop" class="col-span-full z-20 sticky top-0 lg:block hidden">
      <div class="bg-black/65 text-white px-5 py-4 backdrop-blur-sm">
        <Header :currentSection="currentSection" :activeTheme="activeTheme" @handleDisplay="handleDisplay" />
      </div>
    </div>
    <div v-if="!desktop" class="col-span-full z-20 sticky top-0 lg:hidden block">
      <div class="text-white px-5 py-4" :class="activeTheme ? 'bg-[#080810]/95' : 'bg-neutral-100/95 dark:bg-neutral-900/95'">
        <HeaderMob :currentSection="currentSection" :activeTheme="activeTheme" @handleDisplay="handleDisplay" />
      </div>
    </div>
    <div v-if="desktop" class="col-span-full lg:block hidden -mt-24">
      <TopSection :activeTheme="activeTheme" :showWelcomeAnimation="isIntroOn" @handleDisplay="handleDisplay" />
    </div>
    <div v-if="!desktop" data-hero class="col-span-full lg:hidden block -mt-[12vh]" style="height: 80vh">
      <TopSectionMob :showWelcomeAnimation="isIntroOn" @handleDisplay="handleDisplay" />
    </div>
    <div v-if="desktop" class="col-span-full lg:block hidden mt-24 mb-28 playtable" id="aboutMe">
      <SectionTitle track="about" :title="t('aboutMe.title')" :sys-title="t('aboutMe.sysTitle')" />
      <AboutMe :activeTheme="activeTheme" :isIntroOn="isIntroOn" @handleDisplay="handleDisplay" />
    </div>
    <div v-if="!desktop" class="col-span-full lg:hidden block mt-24 playtable" id="aboutMeMob">
      <AboutMeMob :activeTheme="activeTheme" @handleDisplay="handleDisplay" />
    </div>

    <Experience />
    <div v-if="desktop" class="col-span-full lg:block hidden mb-28" id="skills">
      <SectionTitle track="skills" :title="t('skills.title')" :sys-title="t('skills.sysTitle')" />
      <Skills :activeTheme="activeTheme" @handleDisplay="handleDisplay" />
    </div>
    <div v-if="!desktop" class="col-span-full lg:hidden block" id="skillsMob">
      <SkillsMob @handleDisplay="handleDisplay" />
    </div>
    <div v-if="desktop" class="col-span-full lg:block hidden mb-28" id="projects">
      <SectionTitle track="projects" :title="t('projects.title')" :sys-title="t('projects.sysTitle')" />
      <Projects :activeTheme="activeTheme" />
    </div>
    <div v-if="!desktop" class="col-span-full lg:hidden block mb-28" id="projectsMob">
      <ProjectsMob :activeTheme="activeTheme" />
    </div>
    <div v-if="desktop" class="col-span-full lg:block hidden mb-28" id="contact">
      <SectionTitle track="contact" :title="t('contact.title')" :sys-title="t('contact.sysTitle')" />
      <ContactMe :activeTheme="activeTheme" @handleDisplay="handleDisplay" />
    </div>
    <div v-if="!desktop" class="col-span-full lg:hidden block mb-28" id="contactMob">
      <ContactMeMob @handleDisplay="handleDisplay" />
    </div>
    <div class="col-span-full lg:pb-0" :class="activeTheme ? 'pb-[calc(9rem+env(safe-area-inset-bottom))]' : 'pb-[calc(5rem+env(safe-area-inset-bottom))]'">
      <Footer :currentSection="currentSection" :activeTheme="activeTheme" @handleDisplay="handleDisplay" />
    </div>
  </div>

  <button
    v-if="showScrollToTop"
    type="button"
    :aria-label="t('scrollToTop')"
    class="surface-card fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] lg:bottom-4 z-30 left-4 grid size-11 place-items-center"
    :class="activeTheme ? 'text-cyan-300' : 'text-neutral-900 dark:text-neutral-100'"
    @click="scrollToTop">
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
    </svg>
  </button>
  <SideBDock :modal-open="isModalOpen" :stage="stage" @open="openModal" @play="play" @stop="exitClub" @goto="goToTrack" />
  <SideBModal v-if="isModalLoaded" :open="isModalOpen" @close="isModalOpen = false" @play="play" @goto="goToTrack" />

  <Teleport to="body">
    <Transition name="record-stage">
      <RecordStage v-if="isRecordUp" :stage="stage" @ready="beginShow" @tap="retryIntro" />
    </Transition>
    <Transition name="intro">
      <div v-show="stage === 'intro'" class="intro fixed inset-0 z-[206] flex items-center justify-center" :class="{ 'is-shown': isIntroShown }">
        <video
          ref="introVideo"
          v-silent
          playsinline
          preload="auto"
          controlsList="nodownload no-remote-playback noremoteplayback"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          tabindex="-1"
          data-idm-disabled="true"
          idm-skip="true"
          @contextmenu.prevent
          @ended="openClub"
          @error="failIntro"
          class="max-w-3xl w-full drop-shadow-[0_0_30px_rgba(99,102,241,0.8)] rounded-xl pointer-events-none"></video>
      </div>
    </Transition>
  </Teleport>
</template>

<style>
.playtable {
  scroll-margin-top: 16px;
}
/* Invisible until its first frame has been drawn */
.intro {
  opacity: 0;
  pointer-events: none;
}
.intro.is-shown {
  opacity: 1;
  backdrop-filter: blur(4px);
  transition: opacity 0.6s ease;
}
.intro video {
  transition: transform 0.8s ease;
}
.intro:not(.is-shown) video,
.intro-leave-to video {
  transform: scale(0.8) translateY(20px);
}
.intro-leave-active {
  opacity: 1;
  transition: opacity 0.8s ease;
}
.intro-leave-to {
  opacity: 0;
}

.record-stage-enter-active,
.record-stage-leave-active {
  transition: opacity 0.6s ease;
}
.record-stage-enter-from,
.record-stage-leave-to {
  opacity: 0;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
