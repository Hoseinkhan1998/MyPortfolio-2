import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { startBeat, stopBeat } from "./useBeat";
import { MEDIA_URLS, useClubMedia } from "./useClubMedia";
import { prefersReducedMotion } from "./useMotion";
import { useSideB } from "./useSideB";
import { isSplashOn } from "./useSplash";
import { isDark } from "./useTheme";

const INTRO_FROM = 2;

// A tenth of a second of silence, to unlock the audio element inside the tap
const createSilence = () => {
  const samples = 800;
  const view = new DataView(new ArrayBuffer(44 + samples));
  const text = (at, value) => [...value].forEach((char, i) => view.setUint8(at + i, char.charCodeAt(0)));
  text(0, "RIFF");
  view.setUint32(4, 36 + samples, true);
  text(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, 8000, true);
  view.setUint32(28, 8000, true);
  view.setUint16(32, 1, true);
  view.setUint16(34, 8, true);
  text(36, "data");
  view.setUint32(40, samples, true);
  new Uint8Array(view.buffer, 44).fill(128);
  return URL.createObjectURL(new Blob([view], { type: "audio/wav" }));
};

/* The show from the press of play to the exit:
   waiting (files still on their way) > intro > open.
   blocked: the browser wants another tap before it plays the intro. */
export const useClub = () => {
  const { activeTheme } = useSideB();
  const { sources, areVideosReady, startPreload, releaseMedia, setWanted, streamAudio } = useClubMedia();

  const stage = ref(null); // null | "waiting" | "blocked" | "intro" | "open"
  const introVideo = ref(null);
  const audio = ref(null);
  const isIntroShown = ref(false); // true once a frame of the intro is on screen
  const isRecordUp = ref(false); // the big record that fills the wait
  const isIntroOn = computed(() => Boolean(stage.value) && stage.value !== "open");

  let savedTheme = null; // dark/light choice to restore after the club
  let silence = "";
  let context = null;
  let analyser = null;
  let volume = null;

  // --- Sound ---
  const setVolume = (level) => volume?.gain.setTargetAtTime(level, context.currentTime, 0.3);

  // Runs inside the tap: iOS only allows sound that starts from a gesture
  const unlockSound = () => {
    if (!context) {
      context = new (window.AudioContext || window.webkitAudioContext)();
      analyser = context.createAnalyser();
      analyser.fftSize = 256;
      volume = context.createGain();
      context.createMediaElementSource(audio.value).connect(analyser).connect(volume).connect(context.destination);
    }
    context.resume();
    if (areVideosReady.value) return; // the music itself starts in this same tap
    silence ||= createSilence();
    audio.value.src = silence;
    audio.value.play().catch(() => {});
  };

  const startMusic = () => {
    context?.resume();
    setVolume(0.25); // quiet under the intro, full once the club opens
    const source = streamAudio();
    if (audio.value.getAttribute("src") !== source) audio.value.src = source;
    audio.value.play().catch(() => {}); // the visuals still work without sound
  };

  const onAudioError = () => {
    if (!activeTheme.value || audio.value.getAttribute("src") === MEDIA_URLS.audio) return;
    audio.value.src = MEDIA_URLS.audio;
    audio.value.play().catch(() => {});
  };

  // --- Intro ---
  let attempt = 0; // callbacks of an earlier attempt are ignored
  let watchdog = 0;
  let isBlobBroken = false;

  const loadIntro = () => {
    const source = isBlobBroken ? MEDIA_URLS.intro : sources.intro;
    const video = introVideo.value;
    if (!video || !source || video.getAttribute("src") === source) return;
    video.src = source;
    video.currentTime = INTRO_FROM;
  };
  watch(() => sources.intro, (source) => source && !isBlobBroken && loadIntro(), { flush: "sync" });

  const playIntro = () => {
    const current = ++attempt;
    const isCurrent = () => current === attempt && stage.value === "intro";
    const video = introVideo.value;
    loadIntro();
    if (video.currentTime !== INTRO_FROM) video.currentTime = INTRO_FROM;

    // The overlay waits for a real frame, so the page is never dimmed for nothing
    const reveal = () => {
      if (!isCurrent()) return;
      clearTimeout(watchdog);
      video.removeEventListener("timeupdate", onTime);
      isIntroShown.value = true;
      isRecordUp.value = false;
    };
    const onTime = () => {
      if (!isCurrent()) return video.removeEventListener("timeupdate", onTime);
      if (!video.paused && video.currentTime > INTRO_FROM + 0.2) reveal();
    };
    let rewinds = 0;
    const onFrame = (_, frame) => {
      if (!isCurrent()) return;
      const isPlaying = !video.paused && !video.seeking && frame.mediaTime >= INTRO_FROM - 0.1;
      // On a busy page this runs late, and currentTime can be stale by then
      const late = (performance.now() - frame.presentationTime) / 1000;
      const position = Math.max(video.currentTime, frame.mediaTime + late);
      if (isPlaying && (rewinds === 3 || position < INTRO_FROM + 0.25)) return reveal();
      if (isPlaying) {
        // Switching the page to the club held the first frames back
        rewinds += 1;
        video.currentTime = INTRO_FROM;
      }
      video.requestVideoFrameCallback(onFrame);
    };
    if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(onFrame);
    else video.addEventListener("timeupdate", onTime);

    video.play().catch((error) => {
      if (!isCurrent() || error.name === "AbortError") return;
      if (error.name !== "NotAllowedError") return failIntro();
      clearTimeout(watchdog);
      audio.value.pause();
      stage.value = "blocked";
      isRecordUp.value = true;
    });

    const giveUp = () => {
      if (!isCurrent()) return;
      if (document.hidden) watchdog = setTimeout(giveUp, 2000);
      else failIntro();
    };
    clearTimeout(watchdog);
    watchdog = setTimeout(giveUp, isBlobBroken ? 15000 : 5000);
  };

  // First the original file instead of the downloaded copy, then on to the club
  const failIntro = () => {
    if (isBlobBroken) {
      if (stage.value === "intro") openClub();
      return;
    }
    isBlobBroken = true;
    if (stage.value !== "intro") return; // the next press of play uses the original file
    isIntroShown.value = false;
    isRecordUp.value = true;
    playIntro();
  };

  const stopIntro = () => {
    attempt += 1;
    clearTimeout(watchdog);
    isIntroShown.value = false;
    isRecordUp.value = false;
    introVideo.value?.pause();
  };

  // --- The show ---
  const enterClub = () => {
    if (stage.value) return;
    savedTheme = isDark.value;
    unlockSound();
    setWanted(true);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    if (areVideosReady.value) return beginShow();
    stage.value = "waiting";
    isRecordUp.value = true;
  };

  const beginShow = () => {
    setWanted(false);
    activeTheme.value = "techno";
    document.documentElement.classList.add("club");
    startMusic();
    if (prefersReducedMotion()) return openClub();
    stage.value = "intro";
    playIntro();
  };

  // The extra tap some phones ask for, in Low Power Mode for example
  const retryIntro = () => {
    stage.value = "intro";
    playIntro();
    startMusic();
  };

  const openClub = () => {
    stopIntro();
    stage.value = "open";
    isDark.value = true;
    setVolume(1);
    startBeat(analyser);
  };

  const exitClub = () => {
    if (!stage.value) return;
    setWanted(false);
    stopIntro();
    stopBeat();
    if (audio.value) {
      audio.value.pause();
      audio.value.currentTime = 0;
    }
    context?.suspend();
    if (activeTheme.value) isDark.value = savedTheme;
    isSplashOn.value = false;
    activeTheme.value = null;
    stage.value = null;
    document.documentElement.classList.remove("club");
  };

  // Phones pause media and sound while the browser is in the background
  const onVisibility = () => {
    if (document.hidden || !activeTheme.value) return;
    context?.resume();
    if (stage.value === "blocked") return;
    if (audio.value.paused) audio.value.play().catch(() => {});
    if (stage.value === "intro" && introVideo.value.paused && !introVideo.value.ended) introVideo.value.play().catch(openClub);
  };

  onMounted(() => {
    startPreload();
    document.addEventListener("visibilitychange", onVisibility);
  });

  onUnmounted(() => {
    document.removeEventListener("visibilitychange", onVisibility);
    exitClub();
    context?.close();
    if (silence) URL.revokeObjectURL(silence);
    releaseMedia();
  });

  return { stage, introVideo, audio, isIntroOn, isIntroShown, isRecordUp, enterClub, beginShow, retryIntro, exitClub, openClub, failIntro, onAudioError };
};
