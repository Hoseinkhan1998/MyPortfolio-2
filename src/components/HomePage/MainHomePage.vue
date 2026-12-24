<script setup>
import { defineAsyncComponent, ref, nextTick, onMounted, onUnmounted } from "vue";
import { isDark } from "../../composables/useTheme";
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
import { DOCK_ID, useSideB } from "../../composables/useSideB";
import { isSplashOn } from "../../composables/useSplash";
import { prefersReducedMotion } from "../../composables/useMotion";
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
const { activeTheme, isUnlocked } = useSideB();
const isModalOpen = ref(false);
const isModalLoaded = ref(false); // fetched on first open, then kept for its transitions
const showWelcomeAnimation = ref(false);
let savedUserTheme = null; // dark/light choice to restore after the club

const welcomeVideoRef = ref(null);
const audioRef = ref(null);
const glowIntensity = ref(0);
const frequencyBars = ref(new Array(40).fill(0));

let audioCtx = null;
let analyser = null;
let volume = null;
let dataArray = null;
let animationId = null;

const openModal = () => {
  if (activeTheme.value) return;
  isModalLoaded.value = true;
  isModalOpen.value = true;
};

const handleKeyboardShortcut = (e) => {
  if (e.code === "Escape" && activeTheme.value) {
    e.preventDefault();
    exitNightclub();
    return;
  }

  if (e.ctrlKey && e.shiftKey && e.code === "KeyD") {
    e.preventDefault();
    openModal();
  }
};

// Runs inside the click handler: iOS only allows sound that starts from a gesture
const enterClub = () => {
  isModalOpen.value = false;
  savedUserTheme = isDark.value;
  activeTheme.value = "techno";
  startAudio();
  playWelcomeAnimation();
};

const startAudio = () => {
  const audio = audioRef.value;
  if (!audio) return;
  audio.src = `/audio/${activeTheme.value}.mp3`;

  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    dataArray = new Uint8Array(analyser.frequencyBinCount);
    volume = audioCtx.createGain();
    audioCtx.createMediaElementSource(audio).connect(analyser).connect(volume).connect(audioCtx.destination);
  }

  audioCtx.resume();
  setVolume(0.25); // quiet under the intro, full once the club opens
  audio.play().catch(() => {}); // the visuals still work without sound
};

const setVolume = (level) => volume.gain.setTargetAtTime(level, audioCtx.currentTime, 0.3);

const playWelcomeAnimation = async () => {
  showWelcomeAnimation.value = true;
  window.scrollTo({ top: 0, behavior: scrollBehavior() });

  await nextTick(); // the video gets its src with activeTheme
  const video = welcomeVideoRef.value;
  if (!video) return finishIntro();
  // A stalled download must not leave the overlay up
  introTimeout = later(finishIntro, 8000);
  video.currentTime = 2;
  video.play().then(clearIntroTimeout, finishIntro);
};

let introTimeout = null;
const clearIntroTimeout = () => {
  clearTimeout(introTimeout);
  timers.delete(introTimeout);
};

// Runs once per intro: when it ends, fails to load, or can't be played
const finishIntro = () => {
  if (!showWelcomeAnimation.value) return;
  stopIntro();
  startNightclubExperience();
};

const stopIntro = () => {
  clearIntroTimeout();
  showWelcomeAnimation.value = false;
  welcomeVideoRef.value?.pause();
};

const startNightclubExperience = () => {
  isDark.value = true;
  setVolume(1);
  visualizeAudio();
};

const visualizeAudio = () => {
  if (!analyser) return;
  animationId = requestAnimationFrame(visualizeAudio);
  analyser.getByteFrequencyData(dataArray);

  let sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += dataArray[i];
  }
  const averageBass = sum / 10;
  glowIntensity.value = averageBass / 255;

  const step = Math.floor(dataArray.length / 40) || 1;
  for (let i = 0; i < 40; i++) {
    frequencyBars.value[i] = dataArray[i * step] / 255;
  }
};

const exitNightclub = () => {
  if (!activeTheme.value) return;

  stopIntro();

  if (audioRef.value) {
    audioRef.value.pause();
    audioRef.value.currentTime = 0;
  }

  if (animationId) {
    cancelAnimationFrame(animationId);
  }

  glowIntensity.value = 0;
  frequencyBars.value = new Array(40).fill(0);

  if (audioCtx?.state === "running") audioCtx.suspend();

  if (savedUserTheme !== null) isDark.value = savedUserTheme;
  savedUserTheme = null;

  isSplashOn.value = false;
  activeTheme.value = null;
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
  exitNightclub();
  timers.forEach(clearTimeout);
  timers.clear();
  if (scrollFrame) cancelAnimationFrame(scrollFrame);
  audioCtx?.close();
  desktopQuery.removeEventListener("change", updateLayout);
});
</script>

<template>
  <audio ref="audioRef" class="hidden" loop></audio>

  <!-- اکولایزرهای ضخیم دو طرف صفحه با ترانزیشن رنگی روان و شدو متصل به بیس -->
  <div v-if="activeTheme" class="fixed inset-y-0 left-0 w-6 z-50 pointer-events-none flex items-center justify-start pl-3">
    <div
      class="w-3 h-[66vh] rounded-r-xl transition-all duration-75 animate-neon-chroma"
      :style="{
        boxShadow: `0 0 ${20 + glowIntensity * 70}px currentColor, inset 0 0 15px currentColor`,
      }"></div>
  </div>

  <div v-if="activeTheme" class="fixed inset-y-0 right-0 w-6 z-50 pointer-events-none flex items-center justify-end pr-3">
    <div
      class="w-3 h-[66vh] rounded-l-xl transition-all duration-75 animate-neon-chroma"
      :style="{
        boxShadow: `0 0 ${20 + glowIntensity * 70}px currentColor, inset 0 0 15px currentColor`,
      }"></div>
  </div>

  <div
    :class="[
      'grid grid-cols-12 transition-colors duration-1000 relative z-20 overflow-x-clip',
      activeTheme ? 'bg-black/90 text-white' : 'bg-neutral-200 text-neutral-900 dark:text-neutral-100 dark:bg-black',
    ]">
    <div v-if="desktop" class="col-span-full z-20 sticky top-0 lg:block hidden">
      <div class="bg-black/65 text-white px-5 py-4 backdrop-blur-sm">
        <Header :currentSection="currentSection" :activeTheme="activeTheme" :frequencyBars="frequencyBars" @handleDisplay="handleDisplay" />
      </div>
    </div>
    <div v-if="!desktop" class="col-span-full z-20 sticky top-0 lg:hidden block">
      <div class="bg-neutral-100/95 dark:bg-neutral-900/95 text-white px-5 py-4">
        <HeaderMob :currentSection="currentSection" @handleDisplay="handleDisplay" />
      </div>
    </div>
    <div v-if="desktop" class="col-span-full lg:block hidden -mt-24">
      <TopSection :activeTheme="activeTheme" :showWelcomeAnimation="showWelcomeAnimation" @handleDisplay="handleDisplay" />
    </div>
    <div v-if="!desktop" class="col-span-full lg:hidden block -mt-[12vh]" style="height: 80vh">
      <TopSectionMob @handleDisplay="handleDisplay" />
    </div>
    <div v-if="desktop" class="col-span-full lg:block hidden mt-24 mb-28 playtable" id="aboutMe">
      <SectionTitle track="about" :title="t('aboutMe.title')" :sys-title="t('aboutMe.sysTitle')" />
      <AboutMe :activeTheme="activeTheme" :glowIntensity="glowIntensity" @handleDisplay="handleDisplay" />
    </div>
    <div v-if="!desktop" class="col-span-full lg:hidden block mt-24 playtable" id="aboutMeMob">
      <AboutMeMob :activeTheme="activeTheme" :glowIntensity="glowIntensity" @handleDisplay="handleDisplay" />
    </div>

    <Experience />
    <div v-if="desktop" class="col-span-full lg:block hidden mb-28" id="skills">
      <SectionTitle track="skills" :title="t('skills.title')" :sys-title="t('skills.sysTitle')" />
      <Skills :activeTheme="activeTheme" :glowIntensity="glowIntensity" @handleDisplay="handleDisplay" />
    </div>
    <div v-if="!desktop" class="col-span-full lg:hidden block" id="skillsMob">
      <SkillsMob @handleDisplay="handleDisplay" />
    </div>
    <div v-if="desktop" class="col-span-full lg:block hidden mb-28" id="projects">
      <SectionTitle track="projects" :title="t('projects.title')" :sys-title="t('projects.sysTitle')" />
      <Projects :activeTheme="activeTheme" :glowIntensity="glowIntensity" />
    </div>
    <div v-if="!desktop" class="col-span-full lg:hidden block mb-28" id="projectsMob">
      <ProjectsMob :activeTheme="activeTheme" :glowIntensity="glowIntensity" />
    </div>
    <div v-if="desktop" class="col-span-full lg:block hidden mb-28" id="contact">
      <SectionTitle track="contact" :title="t('contact.title')" :sys-title="t('contact.sysTitle')" />
      <ContactMe :activeTheme="activeTheme" :glowIntensity="glowIntensity" @handleDisplay="handleDisplay" />
    </div>
    <div v-if="!desktop" class="col-span-full lg:hidden block mb-28" id="contactMob">
      <ContactMeMob @handleDisplay="handleDisplay" />
    </div>
    <div class="col-span-full pb-[calc(5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Footer :currentSection="currentSection" :activeTheme="activeTheme" :glowIntensity="glowIntensity" @handleDisplay="handleDisplay" />
    </div>
  </div>

  <button
    v-if="showScrollToTop"
    type="button"
    :aria-label="t('scrollToTop')"
    class="surface-card fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] lg:bottom-4 z-30 left-4 grid size-11 place-items-center text-neutral-900 dark:text-neutral-100"
    @click="scrollToTop">
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
    </svg>
  </button>
  <SideBDock :glow-intensity="glowIntensity" :modal-open="isModalOpen" @open="openModal" @play="enterClub" @stop="exitNightclub" @goto="goToTrack" />
  <SideBModal v-if="isModalLoaded" :open="isModalOpen" @close="isModalOpen = false" @play="enterClub" @goto="goToTrack" />

  <Teleport to="body">
    <Transition name="image-fade">
      <div v-show="showWelcomeAnimation" class="fixed inset-0 z-[200] flex items-center justify-center backdrop-blur-sm">
        <video
          ref="welcomeVideoRef"
          :src="activeTheme || (isModalOpen && isUnlocked) ? '/video/welcome2.mp4' : undefined"
          muted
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
          @ended="finishIntro"
          @error="finishIntro"
          class="max-w-3xl w-full drop-shadow-[0_0_30px_rgba(250,204,21,0.8)] rounded-xl pointer-events-none"></video>
      </div>
    </Transition>
  </Teleport>
</template>

<style>
.playtable {
  scroll-margin-top: 16px;
}
.image-fade-enter-active,
.image-fade-leave-active {
  transition:
    opacity 0.8s ease,
    transform 0.8s ease;
}
.image-fade-enter-from,
.image-fade-leave-to {
  opacity: 0;
  transform: scale(0.8) translateY(20px);
}

@keyframes neonChromaShift {
  0% {
    background-color: #ff007f;
    color: #ff007f;
  }
  14% {
    background-color: #00f3ff;
    color: #00f3ff;
  }
  28% {
    background-color: #39ff14;
    color: #39ff14;
  }
  42% {
    background-color: #bd00ff;
    color: #bd00ff;
  }
  56% {
    background-color: #ffe600;
    color: #ffe600;
  }
  70% {
    background-color: #ff003c;
    color: #ff003c;
  }
  84% {
    background-color: #0044ff;
    color: #0044ff;
  }
  100% {
    background-color: #ff6c00;
    color: #ff6c00;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.animate-neon-chroma {
  animation: neonChromaShift 12s linear infinite;
}
</style>
