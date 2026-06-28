import { GoogleGenAI } from "@google/genai";

const json = (body: unknown, status = 200) =>
  Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });

export default async (req: Request) => {
  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  try {
    const { customPrompt } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return json(
        {
          error:
            "GEMINI_API_KEY is missing from the server environment. Please configure it in Netlify environment variables.",
        },
        500,
      );
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "zeta-capital-netlify",
        },
      },
    });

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
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        temperature: 0.3,
        systemInstruction:
          "You are the exclusive automated terminal of Zeta Capital. Your primary directive is to serve information strictly regarding Zeta Capital, its team, its verticals, and its strategic partnerships. You must politely refuse to answer any questions outside this domain.",
      },
    });

    return json({
      report:
        response.text ||
        "Failed to generate report. No response text returned from model.",
    });
  } catch (error) {
    console.error("Gemini API error:", error);
    const message =
      error instanceof Error
        ? error.message
        : "An unexpected error occurred during analysis.";

    return json({ error: message }, 500);
  }
};

export const config = {
  path: "/api/analyze",
};
