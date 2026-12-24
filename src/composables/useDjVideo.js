import { computed, onUnmounted, ref, watch } from "vue";
import { MEDIA_URLS, useClubMedia } from "./useClubMedia";
import { prefersReducedMotion } from "./useMotion";
import { useSideB } from "./useSideB";

const START = 0.5;
const LOOP_FROM = 5;
const STILL_AT = 7; // the frame shown to visitors who prefer reduced motion

/* DJ video in the hero. `isDjOn` turns true once it really shows, so the
   portrait stays in place when the video can't load or play. */
export const useDjVideo = (isIntroOn) => {
  const { activeTheme } = useSideB();
  const { sources } = useClubMedia();
  const djVideo = ref(null);
  const isDjOn = ref(false);
  const isBlobBroken = ref(false);
  const djSource = computed(() => (activeTheme.value ? (isBlobBroken.value ? MEDIA_URLS.dj : sources.dj) || undefined : undefined));

  const show = () => {
    isDjOn.value = Boolean(activeTheme.value);
  };
  const hide = () => {
    isDjOn.value = false;
  };

  const play = () => {
    if (!djVideo.value || !activeTheme.value || isIntroOn() || prefersReducedMotion()) return;
    djVideo.value.play().then(show, (error) => {
      if (error.name === "AbortError") return;
      hide();
      // The browser wants a tap: the portrait stays until the next one
      if (error.name === "NotAllowedError") document.addEventListener("click", play, { once: true });
    });
  };

  const onDjLoaded = () => {
    djVideo.value.currentTime = prefersReducedMotion() ? STILL_AT : START;
    play();
  };
  const onDjSeeked = () => {
    if (prefersReducedMotion()) show();
  };
  const onDjEnded = () => {
    djVideo.value.currentTime = LOOP_FROM;
    play();
  };
  const onDjError = () => {
    if (!activeTheme.value) return;
    hide();
    isBlobBroken.value = true; // one more try, with the original file
  };
  const onVisibility = () => {
    if (!document.hidden && isDjOn.value && djVideo.value?.paused) play();
  };

  watch(isIntroOn, play);
  watch(activeTheme, (theme) => {
    if (theme) return;
    hide();
    document.removeEventListener("click", play);
    djVideo.value?.pause();
  });

  document.addEventListener("visibilitychange", onVisibility);
  onUnmounted(() => {
    document.removeEventListener("visibilitychange", onVisibility);
    document.removeEventListener("click", play);
  });

  return { djVideo, djSource, isDjOn, onDjLoaded, onDjSeeked, onDjEnded, onDjError };
};
