<script setup>
import { isDark, toggleDark } from "../../composables/useTheme";
import { useI18n } from "vue-i18n";
import ClubBars from "../ClubBars.vue";

const emit = defineEmits(["handleDisplay"]);

function handleDisplay(item) {
  emit("handleDisplay", item);
}

const props = defineProps({
  currentSection: String,
  activeTheme: String,
});

const links = [
  ["aboutMeMob", "aboutMe", "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0"],
  ["experience", "experience", "M9 6V3h6v3M2 6h20v14H2zM2 11l10 3 10-3M12 13v3"],
  ["skillsMob", "skills", "M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16"],
  ["projectsMob", "projects", "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"],
  ["contactMob", "contact", "M2 5h20v14H2zM2 6l10 8L22 6"],
];
const { t, locale } = useI18n();

const toggleLanguage = () => {
  locale.value = locale.value === 'en' ? 'fa' : 'en';
};

</script>

<template>
  <div dir="ltr" class="relative grid grid-cols-12">
    <ClubBars v-if="activeTheme" />
    <div class="relative col-span-6">
      <div class="flex justify-start items-center gap-4">
        <!-- Language Switcher -->
        <button
          @click="toggleLanguage"
          class="font-bold text-lg hover:text-cyan-500 transition-colors z-30"
          :class="isDark || activeTheme ? 'text-neutral-100' : 'text-neutral-900'"
        >
          {{ locale === 'en' ? 'FA' : 'EN' }}
        </button>

        <div class="cursor-pointer text-neutral-900 dark:text-neutral-100" :class="{ invisible: activeTheme }">
          <label class="swap !z-30 swap-rotate">
            <!-- this hidden checkbox controls the state -->
            <input type="checkbox" :checked="isDark" @change="toggleDark()" />

            <!-- sun icon -->
            <svg class="swap-off h-8 mt-2 w-8 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path
                d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
            </svg>

            <!-- moon icon -->
            <svg class="swap-on h-8 mt-2 w-8 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path
                d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
            </svg>
          </label>
        </div>
      </div>
    </div>
  </div>
  <Teleport to="body">
    <nav v-beat class="dock-nav fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-neutral-300/50 bg-white/95 text-neutral-700 backdrop-blur-md dark:border-white/10 dark:bg-neutral-950/95 dark:text-neutral-300"
      :dir="locale === 'fa' ? 'rtl' : 'ltr'" :aria-label="locale === 'fa' ? 'بخش‌های سایت' : 'Sections'">
      <button v-for="[id, key, icon] in links" :key="id" type="button"
        :aria-current="props.currentSection === id ? 'location' : undefined"
        :aria-label="t('header.' + key)"
        class="flex flex-col items-center justify-center gap-1 rounded-xl py-2 transition-colors"
        :class="props.currentSection === id && 'bg-cyan-500/10 text-cyan-800 dark:text-cyan-300'"
        @click="handleDisplay(id)">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path :d="icon" />
        </svg>
        {{ key === 'experience' ? (locale === 'fa' ? 'سوابق' : 'work') : t('header.' + key) }}
      </button>
    </nav>
  </Teleport>
</template>

<style scoped>
.dock-nav {
  padding: 5px 4px calc(5px + env(safe-area-inset-bottom));
  font-size: clamp(10px, 3vw, 13px);
  box-shadow: 0 -4px 20px rgb(0 0 0 / 8%);
}
</style>
