import { computed, ref } from "vue";

export const TRACKS = ["about", "experience", "skills", "projects", "contact"];

// Locale keys of the section titles the tracks sit beside
export const TRACK_TITLES = {
  about: "aboutMe.title",
  experience: "career.title",
  skills: "skills.title",
  projects: "projects.title",
  contact: "contact.title",
};

export const DOCK_ID = "side-b-dock";

const STORAGE_KEY = "side-b";

const read = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      found: Array.isArray(saved?.found) ? TRACKS.filter((id) => saved.found.includes(id)) : [],
      hintSeen: saved?.hintSeen === true,
    };
  } catch {
    return { found: [], hintSeen: false };
  }
};

const initial = read();
const found = ref(initial.found);
const hintSeen = ref(initial.hintSeen);
const activeTheme = ref(null); // set while Side B is playing

const save = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ found: found.value, hintSeen: hintSeen.value }));
  } catch {
    // Storage is blocked or full: progress still lasts for this visit
  }
};

const isUnlocked = computed(() => found.value.length === TRACKS.length);
const nextTrack = computed(() => TRACKS.find((id) => !found.value.includes(id)) ?? null);

const collect = (id) => {
  if (!TRACKS.includes(id) || found.value.includes(id)) return;
  found.value = TRACKS.filter((track) => track === id || found.value.includes(track));
  save();
};

const markHintSeen = () => {
  hintSeen.value = true;
  save();
};

export const useSideB = () => ({ found, hintSeen, activeTheme, isUnlocked, nextTrack, collect, markHintSeen });
