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
  fairy: {
    about: "You found me! ✨ Click to set me free, then scroll down a little. I’ve got a secret for you!",
    skills: "We meet again! 🔮 Click me once more, then head down to Contact. See you there!",
    contact: "Here’s my secret! 🌟 Press Ctrl + Shift + D to open Nightclub Mode. 🪩 Click me one last time to say goodbye!"
  },
  nightclub: {
    systemPrompt: "[SYSTEM_PROMPT] >> NIGHTCLUB_ACCESS",
    titleMain: "Ready to Drop the Beat?",
    descMain: "Lights, music and a little cyberpunk. Shall we?",
    hintTitle: "SURPRISE_HINT // HIDDEN_SECRETS",
    hintDesc: "Take a closer look at the edges of the cards. A few surprises are hiding behind keyboard shortcuts, too! 👁️✨",
    enter: "ENTER NIGHTCLUB",
    notYet: "NOT YET",
    systemAlert: "[SYSTEM_ALERT] >> EARLY_ACCESS_ATTEMPT",
    titleSneaky: "THAT WAS QUICK! 👁️",
    descSneaky: "Did you already know the shortcut?",
    msgSneaky: "Give me a second to get things ready. Do you know what’s in here? 😏",
    yesKnow: "YES, I KNOW THE SECRET! 🔥",
    noTesting: "JUST CURIOUS",
    systemAck: "[SYSTEM_STATUS] >> ACCESS_ACKNOWLEDGED",
    titleBravo: "BRAVO, AGENT! 🚀",
    descBravo: "Impressive memory!",
    msgBravo: "You can head in now or wait a few seconds and press Ctrl + Shift + D again.",
    forceUnlock: "LET ME IN 🎧",
    standBy: "I’LL WAIT",
    systemStandDown: "[SYSTEM_STATUS] >> STANDING_DOWN",
    titleAdios: "SEE YOU AROUND! 👋",
    descAdios: "Catch you in the Matrix.",
    msgAdios: "Take a look around the site. When you’re ready, use the same shortcut to come back.",
    back: "BACK TO PORTFOLIO"
  }
};
