export default {
  header: {
    aboutMe: "about me",
    skills: "skills",
    projects: "projects",
    contact: "contact",
    experience: "experience"
  },
  scrollToTop: "Back to top",
  topSection: {
    hi: "Hi, I’m",
    name: "Hosein Mazinani",
    role: "Full-Stack Developer · Frontend Focus"
  },
  aboutMe: {
    title: "About Me",
    sysTitle: "SYSTEM_OVERRIDE // ABOUT_ME",
    explore: "explore",
    sysExplore: ">> FETCH_MORE",
    bio: "I’m Hosein, a full-stack developer based in Tehran. For over four years, most of my work has been on the frontend with TypeScript, React, Next.js, Vue.js and Nuxt.\n\nAt Faranama, I work on a dashboard for about 300 people. One part of the job I enjoy is tracing a small change on screen all the way back to the database. Take Syntelos. Rename a task status and the new name needs to show up on the Kanban board, in filters and in menus right away.",
    archTitle: "Frontend architecture",
    sysArchTitle: "[SYS_PRTCL_01] >> Architecture",
    archDesc: "Each dashboard module loads when you open it. Pinia keeps shared data in sync across modules.",
    pixelTitle: "Responsive interfaces",
    sysPixelTitle: "[SYS_PRTCL_02] >> PIXEL_PERFECT",
    pixelDescDesktop: "Long labels, small screens and a change in reading direction all affect a layout. Try switching between English and Persian here to see how the page adapts.",
    jsTitle: "Full-stack development",
    sysJsTitle: "[SYS_PRTCL_03] >> JS_ECOSYSTEM",
    jsDesc: "In Syntelos, Supabase Realtime sends updates to the Next.js interface. PostgreSQL row-level security keeps each workspace’s data separate.",
    tailwindTitle: "Reusable components",
    sysTailwindTitle: "[SYS_PRTCL_04] >> DESIGN_SYSTEMS",
    tailwindDesc: "At CanGrow, several Octopus ERP modules shared the same components. We built them with Vuetify and Tailwind CSS.",
    debugTitle: "Testing and validation",
    sysDebugTitle: "[SYS_PRTCL_05] >> CORE_DEBUGGING",
    debugDesc: "Vitest and React Testing Library help me check how the interface behaves. Zod catches invalid form data before it reaches the API.",
    aiTitle: "AI and integrations",
    sysAiTitle: "[SYNAPSE_AI] >> ASSISTED_DEV",
    aiDescDesktop: "In Syntelos, you can tell the copilot what task to add and which project it belongs to. You can also check on tasks from your team’s Telegram group."
  },
  career: {
    title: "Experience",
    sysTitle: "CHANGE_LOG // EXPERIENCE",
    role: "Frontend Developer",
    until: "–",
    faranama: {
      company: "Farin Andishe Mandegar (Faranama)",
      location: "Tehran · Full-time · On-site",
      start: "May 2025",
      end: "Present",
      detail: "My main project is a modular Vue 3 dashboard for about 300 people, built with Quasar and Pinia. Socket.IO delivers live updates, while ECharts and Vue Tree Chart show trends and reporting lines. The Persian report editor lets people format text, crop images, pick Jalali dates and export PDFs."
    },
    canGrow: {
      company: "CanGrow",
      location: "Tehran · Full-time · On-site",
      start: "Jun 2023",
      end: "Apr 2025",
      detail: "My role on Octopus ERP covered shared components in Vue 3, Vuetify, Inertia.js and Tailwind CSS. I worked with backend engineers to connect modules to REST APIs. We used Vue I18n for translations, FullCalendar for scheduling and Chart.js for reports."
    },
    freelance: {
      company: "Freelance",
      location: "Tehran · Remote",
      start: "Jun 2022",
      end: "May 2023",
      detail: "Freelance work ranged from launching two mobile-first portfolios to building responsive apps with React, Next.js and Tailwind CSS. Two examples are a Vue film finder with advanced filters and a React video browser with dynamic routes."
    },
    education: "Education",
    degree: "BSc in Economics · Kharazmi University, Tehran · 2016–2020"
  },
  skills: {
    title: "Skills",
    sysTitle: "CORE_MODULES // SKILLS",
    state: "State and routing",
    data: "Data and integrations",
    ui: "Components and forms",
    charts: "Visualization and motion",
    tools: "Testing and tooling"
  },
  projects: {
    title: "Projects",
    sysTitle: "DATABASE // ARCHIVES",
    visit: "Visit",
    developing: "In development",
    more: "Here are six projects I’ve worked on.",
    repos: "Explore all 21 public repositories on GitHub",
    items: {
      syntelos: "Teams can define and reorder task statuses across five views, work together in real time and manage access. A Telegram integration and an AI copilot help everyone keep up with tasks.",
      snapcyte: "I’m working on a microscopy viewer that lets researchers organize experiments, inspect segmentation masks and compare cell counts across regions they select.",
      clone: "Each video has its own URL, so you can share a link straight to it. Axios fetches content from REST APIs for the Material UI interface.",
      history: "Scan a QR code and your phone becomes a remote for a Persian history presentation. MQTT and PeerJS keep the display in sync as you present.",
      mazinshop: "A Persian storefront built with Nuxt 4. Supabase powers product search and category filters, while Pinia shares data across pages.",
      botoffice: "In this Windows app, an AI project manager assigns tasks to a team of agents. A live 3D office lets you see who’s working on what."
    }
  },
  contact: {
    title: "Contact",
    sysTitle: "SECURE_COMMLINK // CONTACT",
    desc1: "Looking for a teammate or have a project in mind?",
    desc2: " I’d love to hear from you.",
    name: "Name",
    email: "Email",
    phone: "Phone",
    message: "Message",
    send: "Send Message",
    sysSend: "TRANSMIT_DATA",
    thanks: "Thanks for getting in touch!",
    sysThanks: "DATA_RECEIVED_//_END_TRANSMISSION",
    empty: "Your message came through without any text."
  },
  footer: {
    copyright: "© {year} Hosein Mazinani. All rights reserved.",
    sysCopyright: "[END_OF_LINE] // © {year} HOSEIN_MAZINANI"
  },
  sideB: {
    title: "Side B",
    teaser: "There’s a Side B",
    hint: "This site has a Side B. Five tracks are hidden beside the section titles. Find them to flip the record.",
    hintAction: "Show me the first one",
    close: "Close",
    track: "Track {n}",
    collect: "Collect {track}: {section}",
    collected: "{track}, {section}: found",
    progress: "{n} of {total}",
    progressLong: "{n} of {total} tracks found",
    next: "Next: {section}",
    unlocked: "Side B is unlocked",
    soundOn: "Heads up: it plays with sound.",
    play: "Play it",
    open: "Side B, {n} of {total} tracks found",
    stop: "Stop",
    stopLabel: "Stop Side B",
    found: "Found",
    find: "Find",
    intro: "There’s a small club on the other side of this record. Find all five tracks to flip it.",
    findNext: "Find the next track",
    playAnyway: "Play it anyway",
    readyTitle: "Side B is ready",
    readyText: "The lights go down and the music starts, with sound on. Check your volume first.",
    stopHintMouse: "Click the record whenever you want to stop. Ctrl + Shift + D brings you back here.",
    stopHintTouch: "Tap the record whenever you want to stop.",
    wait: [
      "Dusting off the record…",
      "Warming up the amps…",
      "Checking the lights…",
      "Finding the right groove…",
      "Letting the DJ in…"
    ],
    waitSlow: "Your connection is slow. Hang on, or come back in a moment.",
    waitTap: "Tap to drop the needle",
    waitStart: "The show is about to start.",
    waitReady: "Here we go.",
    drop: "Drop the needle",
    notNow: "Not now",
    splash: "Paint with the cursor",
    splashTouch: "tap here, then paint",
    splashStop: "tap to stop painting"
  }
};