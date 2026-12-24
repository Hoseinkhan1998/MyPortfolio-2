import { ref, watch } from "vue";
import { prefersReducedMotion } from "./useMotion";
import { useSideB } from "./useSideB";

const START = 0.5;
const LOOP_FROM = 5;
const STILL_AT = 7; // the frame shown to visitors who prefer reduced motion

/* DJ video in the hero. `isDjOn` turns true once it really shows, so the
   portrait stays in place when the video can't load or play. */
export const useDjVideo = (isIntroOn) => {
  const { activeTheme } = useSideB();
  const djVideo = ref(null);
  const isDjOn = ref(false);

  const show = () => {
    isDjOn.value = Boolean(activeTheme.value);
  };
  const hide = () => {
    isDjOn.value = false;
  };

  const play = () => {
    if (!djVideo.value || !activeTheme.value || isIntroOn() || prefersReducedMotion()) return;
    djVideo.value.play().then(show, hide);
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

  watch(isIntroOn, play);
  watch(activeTheme, (theme) => {
    if (theme) return;
    hide();
    djVideo.value?.pause();
  });

  return { djVideo, isDjOn, onDjLoaded, onDjSeeked, onDjEnded, onDjError: hide };
};
