export const profile = {
  name: "Chit Naing",
  email: "chitn0188@gmail.com",
  github: "https://github.com/Chen-maker-pen",
  linkedin: "https://www.linkedin.com/in/chit-naing-9443a1336",
  /** Add the public profile link here and the Indeed logo appears on the home page. */
  indeed: "",
  cv: "/Chit_Naing_CV.pdf",
  availability: "Open to internships, May to August 2027",
};

export const fields = [
  "Software Engineering",
  "Full Stack Development",
  "Mobile Development",
  "AI Automation",
  "3D Animation",
] as const;

/** What the chatbot says about each field when a visitor asks about services. */
export const services: Record<(typeof fields)[number], string> = {
  "Software Engineering":
    "Designing, building, testing and deploying software, with automated tests and continuous integration in GitHub Actions.",
  "Full Stack Development":
    "Complete web apps and SaaS tools: React or Vue front ends, Node.js, Express or CakePHP back ends, and MySQL, SQLite or Firebase for data.",
  "Mobile Development": "Cross-platform Android and iOS apps from one Flutter codebase, such as Chit-Chat Reminder.",
  "AI Automation":
    "Automating business tasks with AI and API integrations, chatbots, and features built on the Claude and Gemini APIs.",
  "3D Animation":
    "3D product demos and room-renovation animations in Blender, and interactive 3D web experiences and browser games in Three.js.",
};

export const experience = [
  {
    role: "Part-time IT Developer",
    place: "MOCOF Furniture, Kuala Lumpur",
    period: "Jun 2026 to now",
    points: [
      "Helped build MOCOF's AI customer assistant chatbot in Botpress.",
      "Look after technical support and troubleshooting for the IT department.",
      "Make 3D product demos and room-renovation animations in Blender, and edit short videos for Instagram, Facebook and TikTok.",
    ],
  },
  {
    role: "Freelance Web and AI Automation Developer",
    place: "Self-employed, remote, for clients in Myanmar",
    period: "Jun 2026 to now",
    points: [
      "Build and deploy custom web apps and SaaS tools, including Royal Z Invoice Generator and LIFETIME: 100 Years.",
      "Automate business tasks with AI, custom code and API integrations.",
      "Create 3D web experiences and browser games with TypeScript, Three.js and Vite.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Software Engineering (Hons)",
  school: "Asia Pacific University, Kuala Lumpur, dual degree with De Montfort University, UK",
  period: "Jul 2025 to 2028 (expected)",
  result: "CGPA 3.51",
};
