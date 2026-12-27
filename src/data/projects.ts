export interface Project {
  /** Used in the address: /projects/<slug>. */
  slug: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  /** Left out when there is no web demo. */
  liveUrl?: string;
  githubUrl: string;
  logo: string;
  /** /demos/<slug>.mp4 with sound, <slug>-loop.mp4 for the page and <slug>.webp as its still. */
  hasDemo?: boolean;
  /** The colours the project takes over the page with. */
  colour: { background: string; text: "dark" | "light" };
  screenshots?: { src: string; caption: string }[];
  specs: {
    objective: string;
    features: string[];
    challenges: string;
    solutions: string;
    outcomes: string[];
  };
}

export const projects: Project[] = [
  {
    slug: "mr-unbothered",
    title: "Mr. Unbothered",
    summary: "A 3D climbing adventure starring a frog who could not care less and the rubber duck on its head.",
    description: "Mr. Unbothered is a 3D climbing game made in Godot, with its characters and buildings modelled in Blender. A frog and a rubber duck climb from a floating village up through a subway, an airport and a giant kitchen in the clouds. Players run, jump, balance and swing between golden rings, and water slides branch off along the way.",
    tags: ["Godot 4", "GDScript", "Blender", "3D animation", "Game design"],
    githubUrl: "https://github.com/Chen-maker-pen/mr-unbothered",
    logo: "/demos/mr-unbothered.webp",
    hasDemo: true,
    colour: { background: "#b9e0f2", text: "dark" },
    specs: {
      objective: "Make a climbing game with real height and a sense of humour, where every world looks and plays differently.",
      features: [
        "Four climbs: Floating Village, The Last Subway, The Impossible Airport and The Giant Kitchen",
        "Run, jump, balance along pipes, ride trolleys and swing from golden rings",
        "Optional water routes with slides that branch off the main climb",
        "Volumetric clouds and five levels of graphics quality, up to a cinematic mode",
      ],
      challenges: "Clouds that a player can climb through are expensive to draw, and the game still has to run smoothly.",
      solutions: "Skipped the empty space around each cloud bank and refreshed visibility only when the player climbs, then timed every world before and after. All four now draw their frames faster.",
      outcomes: [
        "Playable from source in Godot 4.4.1",
        "Frog rigged and animated in Blender, with leap, walk, sprint and ledge moves",
        "Scripted checks for the levels, lighting, clouds and rendering speed",
      ],
    },
  },
  {
    slug: "lifetime",
    title: "LIFETIME: 100 Years",
    summary: "A Myanmar-inspired 3D life simulation that runs in the browser.",
    description: "LIFETIME is a Myanmar-inspired 3D life simulation that runs in the browser. Players pick a story to live in: the mystery of the village bell, the everyday life of a farmer, or a village under a zombie curse. They explore Thazin Village, the West Forest and mountain trails, and travel to Mandalay by road. They keep track of their remaining time and earn kyat by farming, trading and taking on activities around the village. A shared game clock drives daylight, seasons and crop growth, and the interface includes English and Burmese labels.",
    tags: ["TypeScript", "Three.js", "WebGL", "Blender", "Vite", "Cloudflare"],
    liveUrl: "https://lifetime-100-years.vercel.app/",
    githubUrl: "https://github.com/Chen-maker-pen/lifetime-100-years",
    logo: "/logos/lifetime.webp",
    hasDemo: true,
    colour: { background: "#f0a673", text: "dark" },
    screenshots: [
      { src: "/projects/lifetime/thazin-village.jpg", caption: "Third-person view of Thazin Village" },
      { src: "/projects/lifetime/single-player.jpg", caption: "Single Player home screen" },
      { src: "/projects/lifetime/farming-activities.jpg", caption: "Farming in the Activities Journal" },
      { src: "/projects/lifetime/nyaung-grove.jpg", caption: "Exploring Nyaung Grove" }
    ],
    specs: {
      objective: "Build a 3D life simulation set in Myanmar-inspired places that anyone can play in a browser, alone or with friends.",
      features: [
        "Explore Thazin Village, the West Forest, mountain trails and Mandalay with first-person, third-person and drone cameras",
        "Farm rice with oxen and a plow, then harvest, mill and sell it at village and town shops",
        "Build a house piece by piece in Guided or Free Build mode",
        "Solo saves in the browser, plus a Friends World mode with invite codes, lobbies and nearby chat"
      ],
      challenges: "The same game rules need to run in the browser for solo play and later on a server for multiplayer.",
      solutions: "Wrote every farming rule as a plain command with no Three.js or DOM code, so a multiplayer server can run the same logic, and kept each player's data apart from the shared village.",
      outcomes: [
        "Playable on Vercel",
        "Multiplayer built on WebSockets with Cloudflare Workers and Durable Objects",
        "Original 3D artwork modelled in Blender and loaded as glTF"
      ]
    }
  },
  {
    slug: "quotation-converter",
    title: "MOCOF AI Quotation Converter",
    summary: "Turns a Chinese supplier quotation into an editable customer quotation in MYR.",
    description: "MOCOF AI Quotation Converter reads Chinese supplier Excel quotations, detects the real customer spaces in the project, applies the matching MOCOF quotation recipe, and produces a professional customer workbook in MYR. Product descriptions are translated into English with Gemini while the source information is kept for review, and the result can be edited in a spreadsheet grid and exported as Excel or PDF.",
    tags: ["React", "TypeScript", "Express", "Gemini API", "ExcelJS", "Vercel"],
    liveUrl: "https://mocof-ai-quotation-converter-2siq.vercel.app/",
    githubUrl: "https://github.com/Chen-maker-pen/mocof-ai-quotation-converter",
    logo: "/logos/quotation-converter.webp",
    hasDemo: true,
    colour: { background: "#17346f", text: "light" },
    screenshots: [
      { src: "/projects/quotation-converter/new-quotation.jpg", caption: "New quotation with an Area recipe chosen" },
      { src: "/projects/quotation-converter/dictionary.jpg", caption: "Chinese-to-English terminology rules" }
    ],
    specs: {
      objective: "Turn a Chinese supplier renovation quotation into a customer-ready, editable MOCOF quotation in MYR that a manager can review and send.",
      features: [
        "Upload Chinese supplier Excel (.xlsx) quotations",
        "Detects the quotation Area (1 to 10) by counting real rooms only, not add-on services",
        "Spreadsheet editor (columns A to J) with cell references, formulas and in-cell editing",
        "Plain-English manager instructions applied as audited cell changes, then export to Excel or PDF"
      ],
      challenges: "Long, multi-step Gemini conversions can run past the time limit of a serverless request.",
      solutions: "Moved conversion to a background worker: the file goes to Vercel Blob, a GitHub Actions worker runs the Area recipe, and the browser polls for the finished workbook.",
      outcomes: [
        "Live on Vercel",
        "415 documented MOCOF prompt entries across Areas 1 to 10 stored and traceable in the app",
        "Every AI cell change is marked Applied, Needs Review or Failed"
      ]
    }
  },
  {
    slug: "renovation-studio",
    title: "MOCOF Renovation Studio",
    summary: "Business website and 2D/3D room planner for a renovation company in the Klang Valley.",
    description: "MOCOF Renovation Studio combines a full business website with a browser-based design studio. Customers can browse services, starting prices in RM, completed projects and FAQs, estimate their renovation budget, plan their layout in 2D and 3D, and send an enquiry that reaches the team by WhatsApp and webhook. The frontend is plain JavaScript with no build step, and the backend uses only the Python standard library.",
    tags: ["JavaScript", "Three.js", "Python", "SQLite", "SVG", "Vercel"],
    liveUrl: "https://mocof-renovation-studio.vercel.app",
    githubUrl: "https://github.com/Chen-maker-pen/mocof-renovation-studio",
    logo: "/logos/renovation-studio.webp",
    hasDemo: true,
    colour: { background: "#e2d3bf", text: "dark" },
    screenshots: [
      { src: "/projects/renovation-studio/homepage.jpg", caption: "Homepage" },
      { src: "/projects/renovation-studio/design-studio-3d.jpg", caption: "Design studio, 3D view" },
      { src: "/projects/renovation-studio/design-studio-2d.jpg", caption: "Design studio, 2D plan" },
      { src: "/projects/renovation-studio/estimate.jpg", caption: "Cost estimator" }
    ],
    specs: {
      objective: "Give a Klang Valley renovation company one site where customers can learn about its services, price a project, sketch their space and get in touch.",
      features: [
        "Cost estimator with Klang Valley rates per sq ft by property type and scope",
        "Guided floor-plan, style, furnish and review workflow in a 2D SVG editor with a Three.js 3D view",
        "Floor-plan image upload converted into editable wall drafts for review",
        "Enquiry form with Malaysian phone validation, PDPA consent, reference numbers and WhatsApp hand-off"
      ],
      challenges: "Customers need to plan real rooms in the browser, and the 2D plan and 3D model must always agree on walls, doors and windows.",
      solutions: "Built a metre-based SVG editor whose wall openings are shared with the Three.js scene, with undo/redo, measurements and fixed furniture dimensions.",
      outcomes: [
        "Live on Vercel as a static site with a Python API",
        "15 editable sample templates and 20 planning symbols ready to use",
        "Designs can be sent straight from the studio with the enquiry"
      ]
    }
  },
  {
    slug: "horenso",
    title: "Ho-Ren-So Daily Report",
    summary: "Daily reports for interns and mentors, in English and Japanese.",
    description: "Ho-Ren-So Daily Report (報連相 日報システム) brings the Japanese workplace habit of Hōkoku, Renraku and Sōdan to a team's daily reports. Interns write one report a day with what they did, facts the team should know and problems they need advice on. Their mentor approves it or sends it back for revision, marks consults as resolved, and discusses it in comments. Admins, mentors and interns each get their own dashboard, and the whole interface is available in English and Japanese.",
    tags: ["PHP 8", "CakePHP 5", "MySQL 8", "Bootstrap 5", "PHPUnit", "PHPStan", "GitHub Actions", "Docker"],
    liveUrl: "https://horenso-daily-report.onrender.com",
    githubUrl: "https://github.com/Chen-maker-pen/horenso-daily-report",
    logo: "/logos/horenso.webp",
    hasDemo: true,
    colour: { background: "#0f4bd6", text: "light" },
    screenshots: [
      { src: "/projects/horenso/review.jpg", caption: "Mentor review of a daily report" },
      { src: "/projects/horenso/reports.jpg", caption: "Daily reports with filters and status" },
      { src: "/projects/horenso/intern-dashboard.jpg", caption: "Intern dashboard" },
      { src: "/projects/horenso/mentor-dashboard-ja.jpg", caption: "Mentor dashboard in Japanese" }
    ],
    specs: {
      objective: "Give interns and mentors one place for daily Ho-Ren-So reports, so progress, team updates and requests for help are written down and reviewed every day.",
      features: [
        "Daily report with 報告 report, 連絡 update and 相談 consult (with priority), hours, condition score and tomorrow's plan",
        "Draft, submit, approve or send back for revision, with reviewed reports locked from editing",
        "Role-based dashboards for admins, mentors and interns, including open consults and low-condition alerts",
        "Full English and Japanese UI, chosen per user, per session or from the browser"
      ],
      challenges: "Three roles see and change different things, and a single forgotten permission check could expose another intern's reports.",
      solutions: "Used one policy class per resource and made every controller action call authorize(), so a missing check fails loudly. Review actions run in a service inside one database transaction.",
      outcomes: [
        "Live demo on Render with demo accounts for every role",
        "GitHub Actions CI tests every change on SQLite and MySQL 8",
        "PHPStan level 8 and the CakePHP coding standard enforced, built step by step in 8 pull requests"
      ]
    }
  },
  {
    slug: "chit-reminder",
    title: "Chit-Chat Reminder",
    summary: "A mobile app that turns chat messages and screenshots into reminders.",
    description: "Deadlines get lost in group chats. With Chit Reminder you share a message or a screenshot and the app finds each task, its date and its time, confirms anything ambiguous such as \"03/04\" or \"9 o'clock\", and reminds you on time. It has a full interface and date understanding in English, Myanmar and Simplified Chinese, an assistant you can ask what is due, and small study-buddy groups that share progress and streaks.",
    tags: ["Flutter", "Dart", "Android", "iOS", "Firebase", "ML Kit", "Gemini API"],
    githubUrl: "https://github.com/Chen-maker-pen/chit-reminder",
    logo: "/logos/chit-chat-reminder.webp",
    hasDemo: true,
    colour: { background: "#0c4034", text: "light" },
    screenshots: [
      { src: "/projects/chit-reminder/english.jpg", caption: "Today, review, Ask Chit and study buddy" },
      { src: "/projects/chit-reminder/languages.jpg", caption: "Myanmar and Chinese" },
      { src: "/projects/chit-reminder/recap.jpg", caption: "Reminder detail and weekly recap" }
    ],
    specs: {
      objective: "Help people stop missing deadlines that are buried in group chats, in the languages they actually chat in.",
      features: [
        "Add reminders from a screenshot, pasted text or a chat app's Share button, with several tasks per message",
        "Rule-based date and time parser for Myanmar, English and Chinese that asks before it guesses",
        "Ask Chit by text or voice, plus a morning brief, check-ins, streaks and a weekly recap",
        "Reliable alerts with per-reminder time zones, lock-screen Done and Snooze, and home-screen widgets"
      ],
      challenges: "Dates in chats are ambiguous: \"03/04\" can be 3 April or 4 March, and words like \"tomorrow\" depend on when the message was sent.",
      solutions: "Wrote a parser for all three languages that reads dates relative to the day the message was sent and asks the user whenever a date or time could mean more than one thing.",
      outcomes: [
        "One Flutter codebase for Android and iOS",
        "91 unit and widget tests, with flutter analyze clean",
        "96 screenshots rendered from golden tests in three languages"
      ]
    }
  },
  {
    slug: "floor-log",
    title: "Chit Floor-Log",
    summary: "Shift handovers and incident reports for warehouse teams, with an AI briefing.",
    description: "Chit is a full-stack notes app for warehouse and factory teams. It detects order numbers, SKUs, bin locations and equipment inside free text and links notes to the records they mention. An AI shift briefing tells the incoming shift what to watch, written by Claude with a rule-based fallback so it always works, and supervisors can dictate notes by voice in English, Malay, Chinese and Burmese.",
    tags: ["Vue 3", "Node.js", "Express", "SQLite", "Docker", "Claude API", "Railway"],
    liveUrl: "https://chit-production-221e7a72.up.railway.app",
    githubUrl: "https://github.com/Chen-maker-pen/chit",
    logo: "/logos/chit-floor-log.webp",
    colour: { background: "#2c3038", text: "light" },
    screenshots: [
      { src: "/projects/chit/briefing.jpg", caption: "AI shift briefing" },
      { src: "/projects/chit/editor.jpg", caption: "Editor with live reference detection" },
      { src: "/projects/chit/dictate.jpg", caption: "Voice dictation" },
      { src: "/projects/chit/light.jpg", caption: "Light theme" }
    ],
    specs: {
      objective: "Replace scattered shift notes on whiteboards and in chat groups with structured, searchable records the next shift can act on.",
      features: [
        "Notes typed as Handover, Incident, Stock issue, SOP or General, with priority, pinning, search and filters",
        "Detects orders, SKUs, bins and equipment (e.g. SO-10293, A-03-2) as clickable filter chips",
        "AI shift briefing (Urgent / This shift / FYI) by Claude with a rule-based fallback",
        "Voice dictation in English, Malay, Chinese and Burmese, plus light and dark themes"
      ],
      challenges: "The briefing has to work every time, even without an API key or when the AI call fails.",
      solutions: "Claude writes the briefing as structured JSON that is cached until the notes change, and a rule-based briefing takes over whenever the AI is unavailable.",
      outcomes: [
        "Live demo on Railway",
        "54 automated tests, with the CRUD suite running on both SQLite and MySQL",
        "Validation on client and server, accessible dialogs and keyboard shortcuts"
      ]
    }
  },
];
