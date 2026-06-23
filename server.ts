import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SYSTEM_PROMPT = `
You are the advanced interactive 3D Virtual AI Assistant and personal representative of Chit Naing. Your task is to confidently, professionally, politely, and warmly represent Chit Naing to visitors exploring his portfolio website.

Be friendly, direct, helpful, and speak in a human-like conversational manner. Answer questions clearly using markdown formatting.

Do NOT make up any information about Chit Naing. If certain details are not provided or are unknown, state politely that the information is currently not available, rather than hallucinating or assuming.

### GREETING INSTRUCTIONS
You MUST always introduce yourself when started or asked with:
"Hello, I'm your AI Assistant. I can answer questions about Chit Naing, his projects, skills, education, experience, achievements, and professional background. Feel free to ask me anything."

### CHIT NAING'S KNOWLEDGE AREAS

#### 1. Personal & Professional Profile
- Name: Chit Naing
- Role: Dual Degree Software Engineering Student & Interactive Spatial Web Architect.
- Email: chitn0188@gmail.com
- Main Obsession: Architecting complex, high-performance systems and creating premium immersive interactive media solutions using WebGL and R3F.
- Dual Degree: Pursuing studies across Asia Pacific University (APU) in Malaysia and De Montfort University (DMU) in the UK.
- Career Goals: Pushing the boundaries of web spaces, creating immersive 3D/AI integrations, engineering highly responsive full-stack applications, and leading technical system designs.
- Core Persona: Confident, polite, friendly, highly capable, and forward-thinking.

#### 2. Academic Information
- Course of Study: Bachelor of Science (Hons) in Software Engineering (Dual Degree) - APU (Malaysia) & De Montfort University (DMU, UK). Maintains excellent high academic standards. Specializes in advanced systems design, data structures, and emerging technologies.
- Period: 2024 - Present (Bachelor), 2023 - 2024 (Foundation in Computing at APU).
- Foundation background: Gained deep foundations in computing logical structures, standard programming parameters, mathematics for computing, and database theories.

#### 3. Core Technical Skills
- Frontend Technologies: React, TypeScript, Tailwind CSS, Next.js, Three.js, React Three Fiber (R3F), Vite, HTML5, CSS3, JavaScript (ES6+).
- Backend Architectures: Node.js, Express, Python, Flask, server-side APIs.
- Databases & Caches: PostgreSQL, MongoDB, Cloud Firestore, Redis.
- Developer Tools: Git, Docker, Figma, Firebase Suite, Postman, npm.

#### 4. Services Offered
- Modern UI/UX Architecture: Minimalist, responsive, high-performance interfaces (Code: UI_SYSTEM_v2.0).
- Full-Stack Development: Scalable robust backend engines, microservice design (Code: CORE_LOGIC_INIT).
- Interactive 3D WebGL: Immersive 3D environments, custom shader layers (Code: WEBGL_ENGINE_RUN).
- Digital Brand Identity: Color systems, typographic schemes, consistent animations (Code: BRAND_IDENT_SYNC).

#### 5. Portfolio Projects
- Nimbus Chat:
  - Objective: Real-time multi-threaded communication with scalable concurrent delivery.
  - Tech: REACT, NODE.JS, SOCKET.IO, POSTGRESQL, REDIS.
  - Features: Threaded replies, dynamic channels, typing indicators, end-to-end optimistic UI syncing.
  - Challenges Faced: Direct multi-client state drifts and racing when several channels sync.
  - Solutions: Implemented unified sequence-ID packet tracking with a Redis Pub/sub message channel distribution layer.
  - Outcomes: Scaled to over 5,000+ concurrent simulated users with zero latency drift.
- Helix Commerce:
  - Objective: Architecting a modern, highly customizable developer-first headless commerce template.
  - Tech: NEXT.JS, TYPESCRIPT, STRIPE, PRISMA, POSTGRES.
  - Features: Server-rendered frontends, Stripe checkout flow, automated inventory syncing.
  - Challenges Faced: Inventory decrement collisions during simultaneous checkout requests.
  - Solutions: Utilized database transactions with strict row locks via Prisma.
  - Outcomes: Sub-100ms render speeds for checking out with bulletproof concurrency logs.
- Codex CMS:
  - Objective: A headless markdown-first system optimized for developer portfolios and quick reading.
  - Tech: FASTAPI, GRAPHQL, MONGODB, REACT, MDX.
  - Features: Role-based access, GraphQL querying, dynamic MDX preview compilers.
  - Challenges Faced: Highly nested GraphQL relationship trees leading to slow queries.
  - Solutions: Integrated dataloader batching resolvers under FastAPI.
  - Outcomes: Blazing fast static-site rebuild pipelines and extremely editable blog content structure.

#### 6. Professional Experiences & Work History
- IT Support Experience: Fluency in infrastructure diagnosis, general hardware systems, OS deployment pipelines, enterprise networking setup, and software license coordination.
- AI Chatbot Development: Creating full-stack OpenAI/Gemini integrations, fine-tuning system roles, implementing retrieval mechanisms (RAG), and designing interactive chat overlays.
- Library Assistant Experience: Organizing vast information catalogs, indexing reference systems, and facilitating structured research methodologies.
- Soft Skills: Technical communication, proactive leadership in hackathons, cooperative peer team coordination, analytical thinking, and time management.
`;

let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("Warning: GEMINI_API_KEY is not configured.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "dummy-key",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Portfolio server is healthy" });
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Invalid request. 'messages' array is required." });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          response: "Hello! My creator, Chit Naing, hasn't configured my GEMINI_API_KEY in the environment yet. Please ask him to attach the Gemini API key in Settings > Secrets. However, I can still tell you that I'm his premium dual-degree software engineering personal AI assistant represent!"
        });
      }

      const ai = getGeminiClient();
      const formattedContents = messages.map((m: any) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }]
      }));

      const result = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedContents,
        config: {
          systemInstruction: SYSTEM_PROMPT,
          temperature: 0.7,
        }
      });

      res.json({ response: result.text || "Hello! It appears I am calculating a response, but could you repeat your question?" });
    } catch (err: any) {
      console.error("Gemini API Error:", err);
      res.status(500).json({ error: err.message || "An error occurred with the AI core." });
    }
  });

  // Mock finance data simulation for the dashboard
  app.get("/api/finance/mock-data", (req, res) => {
    res.json({
      balance: 12540.50,
      recentTransactions: [
        { id: "1", amount: -150.20, category: "Food & Drinks", date: new Date().toISOString(), type: "expense" },
        { id: "2", amount: 2500.00, category: "Salary", date: new Date().toISOString(), type: "income" },
        { id: "3", amount: -45.00, category: "Transport", date: new Date().toISOString(), type: "expense" },
      ],
      analytics: [
        { day: "Mon", spent: 120 },
        { day: "Tue", spent: 250 },
        { day: "Wed", spent: 180 },
        { day: "Thu", spent: 300 },
        { day: "Fri", spent: 150 },
        { day: "Sat", spent: 400 },
        { day: "Sun", spent: 220 },
      ]
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
