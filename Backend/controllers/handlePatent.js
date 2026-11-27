import { createRequire } from "module";
const r = createRequire(import.meta.url);
const pdf = r("pdf-parse");
import { GoogleGenerativeAI } from "@google/generative-ai";
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const extractPdfText = async (pdfUrl) => {
  try {
    // Only process if it's an http(s) link
    if (!pdfUrl || !pdfUrl.startsWith("http")) {
      return null;
    }
    // Fetch the PDF
    const response = await fetch(pdfUrl);
    if (!response.ok) {
      return null;
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    // Parse with pdf-parse
    const pdfData = await pdf(buffer);

    return pdfData.text || null;
  } catch (error) {
    return null;
  }
};

const handlePatent = async (req, res) => {
  try {
    const { topic, fileText } = req.body;
    const apiKey = process.env.GOOGLE_PATENT_API_KEY;
    let finalTopic = "";

    if (!topic || !apiKey) {
      return res.status(400).json({ error: "Topic and API key are required" });
    }

    if (fileText && fileText.length > 0) {
      fileText.forEach((text, index) => {
        finalTopic += `${text}\n`;
      });
    }
    finalTopic += topic;

    // 1. Fetch SerpAPI Google Patents results
    const response = await fetch(
      `https://serpapi.com/search.json?engine=google_patents&q=${encodeURIComponent(
        finalTopic
      )}&api_key=${apiKey}`
    );

    if (!response.ok)
      throw new Error(`SerpAPI fetch failed: ${response.statusText}`);

    const result = await response.json();

    // 2. Map required fields + extract text if PDF exists
    const patents = await Promise.all(
      (result.organic_results || []).map(async (entry) => {
        const pdfUrl = entry.pdf ?? null;
        let pdfText = null;

        // if (pdfUrl) {
        //   pdfText = await extractPdfText(pdfUrl);
        // }

        return {
          position: entry.position ?? null,
          rank: entry.rank ?? null,
          patent_id: entry.patent_id ?? null,
          patent_link: entry.patent_link ?? entry.serpapi_link ?? null,
          title: entry.title ?? null,
          snippet: entry.snippet ?? null,
          priority_date: entry.priority_date ?? null,
          filing_date: entry.filing_date ?? null,
          grant_date: entry.grant_date ?? null,
          publication_date: entry.publication_date ?? null,
          inventor: entry.inventor ?? entry.inventors ?? null,
          assignee: entry.assignee ?? entry.assignees ?? null,
          publication_number: entry.publication_number ?? null,
          language: entry.language ?? null,
          thumbnail: entry.thumbnail ?? null,
          pdf: pdfUrl,
          figures: Array.isArray(entry.figures) ? entry.figures : [],
          country_status: entry.country_status ?? {},
          extracted_text: null,
        };
      })
    );

    //format patent results for gemini prompt
    const formattedResults = patents
      .map(
        (r) => `
      Title: ${r.title}
      Inventors: ${
        Array.isArray(r.inventor) ? r.inventor.join(", ") : r.inventor
      }
      Assignee: ${
        Array.isArray(r.assignee) ? r.assignee.join(", ") : r.assignee
      }
      Summary: ${r.snippet}
      Link: ${r.patent_link}
      `
      )
      .join("\n\n");

    const finalPrompt = `
            You are an expert in patent research and technology analysis.
            I have a new idea described as: "${finalTopic}".
            Here are existing patents that may be related to this idea:
            ${formattedResults}
            Please perform the following tasks:
            1. Summarize the key findings, trends, and research gaps in the listed patents.
            2. Compare the idea "${finalTopic}" with the patents above.
            3. Determine if the idea is novel or if similar inventions already exist.
            4. Highlight which parts of the idea are unique and which parts overlap with existing patents.
            5. Provide references for each comparison (use patent titles or links).

            Respond in a clear, structured format suitable for a patent novelty report.
            `;

    const modelName = process.env.GEMINI_MODEL_NAME || "gemini-1.5-flash";
    const model = genAI.getGenerativeModel({
      model: modelName,
    });
    const aiResponse = await model.generateContent(finalPrompt);
    const summaryText =
      aiResponse?.response?.text &&
      typeof aiResponse.response.text === "function"
        ? aiResponse.response.text()
        : aiResponse?.response?.outputText ||
          aiResponse?.response ||
          "No response from AI Model";

    return res.json({
      count: patents.length,
      results: patents,
      summary: summaryText,
    });
  } catch (error) {
    console.error("Patent Error:", error);
    let errorMessage = "An error occurred while analyzing patents.";
    const errStr = error?.message || error?.toString() || "";

    if (errStr.includes("429") || errStr.includes("RESOURCE_EXHAUSTED") || errStr.toLowerCase().includes("quota")) {
      errorMessage = "Gemini API rate limit or quota exceeded. Please wait a moment or check your API quota.";
    } else if (errStr.includes("SerpAPI fetch failed")) {
      errorMessage = "Failed to fetch patents from Google Patents API (SerpAPI). Please check your GOOGLE_PATENT_API_KEY.";
    } else if (error?.message) {
      errorMessage = error.message;
    }

    return res.status(500).json({ error: errorMessage });
  }
};

export { handlePatent };
