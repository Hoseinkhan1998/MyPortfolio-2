<script setup>
import { onMounted, onUnmounted, watch } from "vue";
import { defineAsyncComponent } from "vue";
const SplashCursor = defineAsyncComponent(() => import("./components/SplashCursor.vue"));
import { useI18n } from 'vue-i18n';
import { isSplashOn } from './composables/useSplash.js';
import { setDocumentDirection } from './i18n.js';

const { locale, t } = useI18n();

watch(locale, (newLocale) => {
  setDocumentDirection(newLocale);
  document.title = t('topSection.name') + ' | ' + t('topSection.role');
  document.querySelector('meta[name=description]')?.setAttribute('content', t('aboutMe.bio').split('\n')[0]);
  try {
    localStorage.setItem('user-locale', newLocale);
  } catch {
    // Storage is blocked: the choice lasts for this visit
  }
}, { immediate: true });

const handleKeyDown = (e) => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.code === "KeyF" || e.key === "F" || e.key === "f")) {
    e.preventDefault();
    isSplashOn.value = !isSplashOn.value;
    return;
  }

  if (e.code === "Escape" && isSplashOn.value) {
    e.preventDefault();
    isSplashOn.value = false;
  }
};

onMounted(() => {
  window.addEventListener("keydown", handleKeyDown);
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeyDown);
});
</script>

<template>
  <div class="grid grid-cols-12 relative overflow-x-clip">
    <div class="col-span-full">
      <router-view></router-view>
    </div>
    <SplashCursor v-if="isSplashOn" />
  </div>
</template>


<style>
@font-face {
  font-family: "IRANSansX";
  src: url("/IRANSansX-Regular.woff") format("woff");
  font-weight: normal;
  font-style: normal;
}
body {
  font-family: "IRANSansX", sans-serif;
}
html.dark {
  color-scheme: dark;
}
</style>
