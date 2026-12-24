export default {
  header: {
    aboutMe: "about me",
    skills: "skills",
    projects: "projects",
    contact: "contact",
    experience: "experience"
  },
  topSection: {
    hi: "Hi, I am",
    name: "Hosein Mazinani",
    role: "Full-Stack Developer · Frontend Focus"
  },
  aboutMe: {
    title: "About Me",
    sysTitle: "SYSTEM_OVERRIDE // ABOUT_ME",
    explore: "explore",
    sysExplore: ">> FETCH_MORE",
    bio: "I’m Hosein Mazinani, a full-stack developer based in Tehran. For over four years I’ve focused on frontend engineering with TypeScript, React, Next.js, Vue.js and Nuxt.\n\nAt Faranama, I build dashboards for teams working in Persian. In my own projects, I work across the stack. For Syntelos, I made custom task statuses work consistently across the Kanban board, filters and menus, down to the PostgreSQL functions that keep them in sync.",
    archTitle: "Frontend architecture",
    sysArchTitle: "[SYS_PRTCL_01] >> Architecture",
    archDesc: "I split dashboards into modules, share state with Pinia and load each feature on demand to keep the initial bundle small.",
    pixelTitle: "Responsive interfaces",
    sysPixelTitle: "[SYS_PRTCL_02] >> PIXEL_PERFECT",
    pixelDescDesktop: "I build layouts that adapt to small screens, long labels and right-to-left text. My portfolio supports both Persian and English.",
    jsTitle: "Full-stack development",
    sysJsTitle: "[SYS_PRTCL_03] >> JS_ECOSYSTEM",
    jsDesc: "In Syntelos, I connected a Next.js interface to Supabase Realtime and used PostgreSQL row-level security to separate workspace data.",
    tailwindTitle: "Reusable components",
    sysTailwindTitle: "[SYS_PRTCL_04] >> DESIGN_SYSTEMS",
    tailwindDesc: "At CanGrow, I used Vuetify and Tailwind CSS to build components that multiple ERP modules could share.",
    debugTitle: "Testing and validation",
    sysDebugTitle: "[SYS_PRTCL_05] >> CORE_DEBUGGING",
    debugDesc: "I use Vitest and React Testing Library to check behavior, and Zod to validate form data before it reaches the API.",
    aiTitle: "AI and integrations",
    sysAiTitle: "[SYNAPSE_AI] >> ASSISTED_DEV",
    aiDescDesktop: "I built a copilot for Syntelos that turns plain-language requests into project and task actions. Teams can also check work from a Telegram group."
  },
  career: {
    title: "Experience",
    role: "Frontend Developer",
    until: "–",
    faranama: {
      company: "Farin Andishe Mandegar (Faranama)",
      location: "Tehran · Full-time · On-site",
      start: "May 2025",
      end: "Present",
      detail: "I build a modular dashboard for about 300 users with Vue 3, Quasar and Pinia. Socket.IO streams updates to the dashboard, while ECharts and Vue Tree Chart show trends and reporting lines. I also built a Persian reporting workflow with rich text, image cropping, Jalali dates and PDF export."
    },
    canGrow: {
      company: "CanGrow",
      location: "Tehran · Full-time · On-site",
      start: "Jun 2023",
      end: "Apr 2025",
      detail: "I developed shared components for Octopus ERP with Vue 3, Vuetify, Inertia.js and Tailwind CSS. I worked with backend engineers to connect modules to REST APIs, added multilingual support with Vue I18n and built scheduling and reporting views with FullCalendar and Chart.js."
    },
    freelance: {
      company: "Freelance",
      location: "Tehran · Remote",
      start: "Jun 2022",
      end: "May 2023",
      detail: "I launched two mobile-first portfolios and built responsive web apps with React, Next.js and Tailwind CSS. My work included a Vue film discovery interface with advanced filters and a React video browser with dynamic routes and API-driven content."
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
    more: "These six projects are a selection of my work.",
    repos: "Browse 21 public repositories on GitHub",
    items: {
      syntelos: "Teams define and reorder task statuses across five project views. I built live collaboration, workspace permissions, a Telegram integration and an AI copilot for task management.",
      snapcyte: "I’m developing a microscopy image viewer. Researchers can organize experiments, inspect segmentation masks and compare cell counts across selected regions.",
      clone: "A video browser with dynamic routes for each video. Axios loads content from REST APIs into a Material UI interface.",
      history: "Presenters scan a QR code to pair a phone with a Persian research display, then control it in real time using MQTT and PeerJS.",
      mazinshop: "A Persian storefront built with Nuxt 4. I connected product search and category filters to Supabase and used Pinia to share state across views.",
      botoffice: "I’m building a Windows app where an AI project manager delegates tasks to a team of agents. A live 3D office shows who is working on each task."
    }
  },
  contact: {
    title: "Contact",
    sysTitle: "SECURE_COMMLINK // CONTACT",
    desc1: "Have a role or a project in mind?",
    desc2: " Send me a message.",
    name: "Name",
    email: "Email",
    phone: "Phone",
    message: "Message",
    send: "Send Message",
    sysSend: "TRANSMIT_DATA",
    thanks: "Thanks for your message",
    sysThanks: "DATA_RECEIVED_//_END_TRANSMISSION",
    empty: "Thanks for your empty message"
  },
  footer: {
    copyright: "© {year} Hosein Mazinani. All rights reserved.",
    sysCopyright: "[END_OF_LINE] // © {year} HOSEIN_MAZINANI"
  },
  fairy: {
    about: "Psst! ✨ You found me! CLICK on me to set me free, then keep scrolling down... I have an intriguing secret waiting for you below!",
    skills: "Aha, you're on my trail! 🔮 CLICK me again, then rush down to the Contact section... The ultimate magic is about to unfold!",
    contact: "You reached the end! 🌟 Here's the grand reveal: Press Ctrl + Shift + D to ignite Nightclub Mode! 🪩 Now CLICK me for my final farewell!"
  },
  nightclub: {
    systemPrompt: "[SYSTEM_PROMPT] >> NIGHTCLUB_ACCESS",
    titleMain: "Ready to Drop the Beat?",
    descMain: "Initiate full cyberpunk audiovisual experience",
    hintTitle: "SURPRISE_HINT // HIDDEN_SECRETS",
    hintDesc: "Keep your eyes peeled across every corner of the site! Search card margins and secret keyboard combinations... multiple hidden easter eggs are waiting to be uncovered! 👁️✨",
    enter: "ENTER NIGHTCLUB",
    notYet: "NOT YET",
    systemAlert: "[SYSTEM_ALERT] >> EARLY_ACCESS_ATTEMPT",
    titleSneaky: "WOAH, SNEAKY DEV! 👁️",
    descSneaky: "You already know the secret shortcut?",
    msgSneaky: "Hold tight! The matrix engines & video streams are currently initializing in the background... Do you actually know what happens in here? 😏",
    yesKnow: "YES, I KNOW THE SECRET! 🔥",
    noTesting: "NO, JUST TESTING",
    systemAck: "[SYSTEM_STATUS] >> ACCESS_ACKNOWLEDGED",
    titleBravo: "BRAVO, AGENT! 🚀",
    descBravo: "Impressive memory!",
    msgBravo: "The background video streams are finalizing right now. You can force-unlock access right now or wait a second and hit Ctrl + Shift + D again!",
    forceUnlock: "FORCE UNLOCK & ENTER 🎧",
    standBy: "STAND BY (CLOSE)",
    systemStandDown: "[SYSTEM_STATUS] >> STANDING_DOWN",
    titleAdios: "ADIOS, AMIGO! 👋",
    descAdios: "See you around the matrix",
    msgAdios: "No problem! Take your time exploring the portfolio. The full nightclub experience will be waiting for you once initialization finishes!",
    back: "BACK TO PORTFOLIO"
  },
};
