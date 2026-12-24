import { computed, ref, shallowReactive } from "vue";

/* Fetches the club's files in the background, whole and one at a time, and
   keeps them as object URLs. Playback then never waits for the network. */

export const MEDIA_URLS = {
  intro: "/video/welcome2.mp4",
  dj: "/video/hoseindj.mp4",
  audio: "/audio/techno.mp3",
};

const ORDER = ["intro", "dj", "audio"];
const TYPES = { intro: "video/mp4", dj: "video/mp4", audio: "audio/mpeg" };
const SIZES = { intro: 1255211, dj: 696671, audio: 3489585 }; // used until the server states a length
const STALL_AFTER = 20000;
const MAX_DELAY = 30000;

const sources = shallowReactive({ intro: "", dj: "", audio: "" });
const parts = shallowReactive({ intro: 0, dj: 0 }); // downloaded share of each video
const isOffline = ref(false);
const isQuiet = ref(false); // no bytes for a while

const areVideosReady = computed(() => Boolean(sources.intro && sources.dj));
const progress = computed(() => (parts.intro * SIZES.intro + parts.dj * SIZES.dj) / (SIZES.intro + SIZES.dj));
const isStalled = computed(() => isOffline.value || isQuiet.value);

let session = 0;
let isRunning = false;
let isWanted = false; // a visitor is waiting for the show
let request = null; // { key, controller } of the one download in flight
let quietTimer = 0;
let deadTimer = 0;
let wake = null; // ends the pause between two attempts

const watchForSilence = () => {
  clearTimeout(quietTimer);
  isQuiet.value = false;
  quietTimer = setTimeout(() => (isQuiet.value = true), STALL_AFTER);
};

// A connection that has gone dead is dropped, and the next attempt opens a new one
const watchConnection = (controller) => {
  clearTimeout(deadTimer);
  deadTimer = setTimeout(() => controller.abort(), STALL_AFTER);
};

// A host may answer a wrong path with its index page and status 200
const isMedia = async (blob, key) => {
  const bytes = new Uint8Array(await blob.slice(0, 12).arrayBuffer());
  const text = String.fromCharCode(...bytes);
  if (key !== "audio") return text.slice(4, 8) === "ftyp";
  return text.startsWith("ID3") || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0);
};

// `kept` survives failed attempts, so a dropped download continues where it stopped
const download = async (key, kept) => {
  const controller = new AbortController();
  request = { key, controller };
  watchConnection(controller);
  const headers = kept.loaded ? { Range: `bytes=${kept.loaded}-` } : undefined;
  const response = await fetch(MEDIA_URLS[key], { headers, signal: controller.signal, priority: isWanted ? "auto" : "low" });
  if (response.status === 416) kept.reset();
  if (!response.ok || /^text\/|json/.test(response.headers.get("content-type") ?? "")) {
    controller.abort();
    throw new Error(`No media at ${MEDIA_URLS[key]} (${response.status})`);
  }

  const range = /bytes (\d+)-\d+\/(\d+)/.exec(response.headers.get("content-range") ?? "");
  const isResumed = response.status === 206 && Number(range?.[1]) === kept.loaded && (!kept.total || Number(range[2]) === kept.total);
  if (!isResumed) {
    const wasPartial = response.status === 206;
    kept.reset();
    if (wasPartial) {
      controller.abort();
      throw new Error("The file changed on the server");
    }
    kept.total = response.headers.get("content-encoding") ? 0 : Number(response.headers.get("content-length")) || 0;
  }

  const report = () => {
    if (key in parts) parts[key] = Math.min(kept.loaded / (kept.total || SIZES[key]), 0.99);
  };
  const reader = response.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    kept.chunks.push(value);
    kept.loaded += value.length;
    report();
    watchForSilence();
    watchConnection(controller);
  }
  if (kept.total && kept.loaded < kept.total) throw new Error("The download was cut short");

  const blob = new Blob(kept.chunks, { type: TYPES[key] });
  if (!(await isMedia(blob, key))) {
    kept.reset();
    throw new Error(`Not a media file: ${MEDIA_URLS[key]}`);
  }
  return blob;
};

const pause = (ms) =>
  new Promise((resolve) => {
    const timer = setTimeout(resolve, ms);
    wake = () => {
      clearTimeout(timer);
      resolve();
    };
  });

const run = async () => {
  if (isRunning) return;
  isRunning = true;
  const current = session;
  watchForSilence();

  for (const key of ORDER) {
    const kept = {
      chunks: [],
      loaded: 0,
      total: 0,
      reset() {
        this.chunks = [];
        this.loaded = this.total = 0;
      },
    };
    for (let attempt = 0; !sources[key]; attempt++) {
      // The show starts as soon as the videos are in, with the music streaming
      if (key === "audio" && isWanted) {
        streamAudio();
        break;
      }
      const before = kept.loaded;
      try {
        const blob = await download(key, kept);
        if (current !== session) return;
        request = null;
        sources[key] = URL.createObjectURL(blob);
        if (key in parts) parts[key] = 1;
      } catch {
        if (current !== session) return;
        request = null;
        if (sources[key]) break; // streaming took over
        if (kept.loaded > before) attempt = 0;
        await pause(Math.min(1000 * 2 ** attempt, MAX_DELAY));
        if (current !== session) return;
      }
    }
  }
  clearTimeout(quietTimer);
  clearTimeout(deadTimer);
  isRunning = false;
};

/* The music's address right now. If its download isn't finished it stops, and
   the audio element streams the file instead of fetching it a second time. */
const streamAudio = () => {
  if (!sources.audio) {
    sources.audio = MEDIA_URLS.audio;
    if (request?.key === "audio") request.controller.abort();
    wake?.();
  }
  return sources.audio;
};

const setWanted = (wanted) => {
  isWanted = wanted;
  if (!wanted) return;
  if (!areVideosReady.value) watchForSilence();
  run();
  wake?.();
};

const onOnline = () => {
  isOffline.value = false;
  wake?.();
};
const onOffline = () => {
  isOffline.value = true;
};

const startWhenIdle = () => {
  if ("requestIdleCallback" in window) requestIdleCallback(run, { timeout: 1500 });
  else setTimeout(run, 300);
};

const startPreload = () => {
  isOffline.value = !navigator.onLine;
  window.addEventListener("online", onOnline);
  window.addEventListener("offline", onOffline);
  // After the page's own files, so the first paint never competes with these
  if (document.readyState === "complete") startWhenIdle();
  else window.addEventListener("load", startWhenIdle, { once: true });
};

const releaseMedia = () => {
  session += 1;
  isRunning = isWanted = false;
  window.removeEventListener("load", startWhenIdle);
  window.removeEventListener("online", onOnline);
  window.removeEventListener("offline", onOffline);
  clearTimeout(quietTimer);
  clearTimeout(deadTimer);
  request?.controller.abort();
  request = null;
  wake?.();
  for (const key of ORDER) {
    if (sources[key].startsWith("blob:")) URL.revokeObjectURL(sources[key]);
    sources[key] = "";
    if (key in parts) parts[key] = 0;
  }
};

export const useClubMedia = () => ({ sources, areVideosReady, progress, isStalled, startPreload, releaseMedia, setWanted, streamAudio });
