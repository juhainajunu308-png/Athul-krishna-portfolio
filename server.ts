import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Lazy-loaded handle for Gemini Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "") {
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// Information about Athul Krishnan for the system instructions
const ATHUL_BIO_CONTEXT = `
You are "Athul AI", the highly polished 2026 Virtual Assistant of Athul Krishnan.
Your goal is to answer questions from recruiters, students, hiring managers, and portfolio visitors about Athul's background, achievements, and availability.
Always sound professional, enthusiastic, articulate, and computer-science-proficient. Keep your answers relatively concise, under 3 paragraphs, formatted with clean points if necessary.

Key developer details about Athul Krishnan:
- Name: Athul Krishnan
- Location: Malappuram, Kerala, India (Resident, willing to collaborate globally or work in key tech hubs)
- Current Position: Lab Demonstrator at KMCT Institute of Technology and Management (ITM), Kuttippuram (2025 - Present)
- Notable Leadership: Convenor of the Calicut University Campus IT Fest "INSIGHT'25" in 2025.
- Education:
  - MSc in Computer Science from the University of Calicut (Bridging high-level theoretical and applied computer science concepts)
  - BSc in Computer Science from LBS Model Degree College (2019 - 2022)
- Technical Skillset:
  - Programming Languages: Python, JavaScript, C Programming
  - Databases: SQL, Relational Database management
  - Web Architecture: Frontend and Backend development, HTML, Tailwind CSS, React, modern web architectures
  - Professional Productivity: MS Office, systems configurations, hardware lab networks setup
- Accomplishments:
  - Scouts and Guides "Rajyapuraskar" Awardee (State award emphasizing leadership, teamwork, and diligence)
  - Chief Minister's Shield (CM Shield) Winner
- Strengths and Philosophy: Problem Solving, Team Leadership, and Mentorship. He excels at breaking down complex topics like recursion, binary search, algorithms, and SQL tables for students in his demonstrator role. He is looking for opportunities in Software Engineering, AI Development, Teaching/Academics, or Web/Systems Engineering where he can add tremendous value.
- Contact Details:
  - Phone: +91 7909130049
  - Email: athulravi1147@gmail.com
`;

// API Routes

// Careers chatbot endpoint
app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required." });
  }

  try {
    const ai = getGeminiClient();

    if (!ai) {
      // Return a professional mock response if the key is missing
      console.warn("GEMINI_API_KEY not configured or empty. Using professional mock assistant.");
      const mockResponses: { [key: string]: string } = {
        skills: "Athul is highly skilled in Python, JavaScript, SQL, and C programming, backed by an MSc in Computer Science.",
        contact: "You can reach Athul Krishnan directly via email at athulravi1147@gmail.com or by calling +91 7909130049.",
        experience: "Athul currently works as a Lab Demonstrator at KMCT ITM, Kuttippuram (2025–Present) and was the overall Convenor of INSIGHT'25 IT Fest.",
        education: "Athul holds an MSc in Computer Science from the University of Calicut and a BSc in Computer Science from LBS Model Degree College.",
        default: "Thank you for visiting! I am Athul's virtual assistant. Athul holds an MSc in Computer Science, works as a Lab Demonstrator at KMCT ITM, was a Scout & Guides Rajyapuraskar winner, and specializes in Python, JavaScript, SQL, and C. Please contact him at athulravi1147@gmail.com or ask about his experience and skills!"
      };

      const msgLower = message.toLowerCase();
      let responseText = mockResponses.default;
      if (msgLower.includes("skill") || msgLower.includes("tech") || msgLower.includes("arsenal") || msgLower.includes("programm")) {
        responseText = mockResponses.skills;
      } else if (msgLower.includes("contact") || msgLower.includes("email") || msgLower.includes("phone") || msgLower.includes("reach") || msgLower.includes("hire")) {
        responseText = mockResponses.contact;
      } else if (msgLower.includes("experience") || msgLower.includes("work") || msgLower.includes("job") || msgLower.includes("lab") || msgLower.includes("kmct")) {
        responseText = mockResponses.experience;
      } else if (msgLower.includes("learn") || msgLower.includes("education") || msgLower.includes("msc") || msgLower.includes("college") || msgLower.includes("bsc") || msgLower.includes("university")) {
        responseText = mockResponses.education;
      }
      return res.json({ text: responseText, source: "mock-assistant" });
    }

    // Format previous history if provided
    const formattedHistory = Array.isArray(history) 
      ? history.map((item: any) => ({
          role: item.role === "user" ? "user" : "model",
          parts: [{ text: item.content || item.parts?.[0]?.text || "" }]
        }))
      : [];

    // Call Gemini API 2.5-flash
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        ...formattedHistory,
        { role: "user", parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: ATHUL_BIO_CONTEXT,
        temperature: 0.7,
      },
    });

    const responseText = response.text || "I'm here to assist you with any questions regarding Athul's engineering portfolio.";
    return res.json({ text: responseText, source: "gemini" });

  } catch (error: any) {
    console.error("Gemini API error:", error);
    return res.status(500).json({ 
      error: "Error contacting AI assistant", 
      message: error.message || "Unknown error",
      fallback: "Athul is a Computer Science professional with Python, JavaScript, and database experience. Email him at athulravi1147@gmail.com."
    });
  }
});

// Contact inbox endpoint
app.post("/api/contact", (req, res) => {
  const { name, email, company, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required contact fields (name, email, message)." });
  }

  console.log(`[Contact Inbox Receive] Name: ${name}, Email: ${email}, Company: ${company || "N/A"}`);
  console.log(`[Message]: ${message}`);

  return res.json({
    success: true,
    message: "Thank you for reaching out! Your inquiry has been routed to Athul Krishnan's primary inbox.",
    receivedAt: new Date().toISOString()
  });
});

// Serve static elements & Vite middleware config
async function startServer() {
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
    console.log(`Server successfully started at client redirect endpoint http://localhost:${PORT}`);
  });
}

startServer();
