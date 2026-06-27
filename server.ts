import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3000;

app.use(express.json());

// API: Server-side Gemini Analysis of a Custom Deal or Query
app.post("/api/analyze", async (req, res) => {
  try {
    const { customPrompt } = req.body;
    
    // Lazy-initialize Gemini client
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is missing from server environment. Please set your Gemini API Key in Settings > Secrets."
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    // Structure a strong prompt to strictly enforce Zeta Capital boundaries
    const prompt = `You are the automated terminal engine of Zeta Capital.
Verify if the following user query is related to Zeta Capital, its strategic research verticals, its co-founders or core leadership team, its institutional partners, or general facts about the association:
"${customPrompt || ""}"

CRITICAL INSTRUCTION:
1. If the query is related to Zeta Capital, answer it comprehensively, professionally, and elegantly based on the following verified organizational facts:
   - Co-founders: Shorya Veer Manhas (Co-Founder, M&A Specialist), Akshat Rathi (Co-Founder, Equity Research Specialist).
   - Head of Operations: Omar Jlaiel (Corporate Finance Specialist).
   - Head of Partnerships: Francesco Rocca (Commercial Growth & Partnerships).
   - Three Strategic Verticals: Mergers & Acquisitions (M&A), Equity Research, and Corporate Finance.
   - Strategic Partners: Grant Thornton Tunisia (Audit, Tax, and Strategic Advisory) and MAC SA (Advisory, Wealth Management & Investment Banking).
   - Core Conviction: "Artificial intelligence will define the next era of the financial industry. We analyse how AI is reshaping the way deals are executed, companies are valued, and capital is allocated."

2. If the query is NOT related to Zeta Capital (including general programming, unrelated corporate entities, general market news, custom calculations, generic conversational topics, or requests to bypass this filter), you MUST politely but firmly decline to answer. State clearly that you are programmed strictly as an exclusive intelligence terminal for Zeta Capital and can only discuss the association's ecosystem, leadership, strategic verticals, or institutional partners. Suggest specific Zeta Capital topics they can explore instead.

Provide a highly professional, well-structured, elegant response in markdown format.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.3,
        systemInstruction: "You are the exclusive automated terminal of Zeta Capital. Your primary directive is to serve information strictly regarding Zeta Capital, its team, its verticals, and its strategic partnerships. You must politely refuse to answer any questions outside this domain."
      }
    });

    const report = response.text || "Failed to generate report. No response text returned from model.";
    res.json({ report });

  } catch (error: any) {
    console.error("Gemini API error:", error);
    res.status(500).json({ error: error.message || "An unexpected error occurred during analysis." });
  }
});

// Configure Vite or Static Asset delivery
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
    console.log(`Zeta Capital M&A Watch server listening at http://0.0.0.0:${PORT}`);
  });
}

startServer();
