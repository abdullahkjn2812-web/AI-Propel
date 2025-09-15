import { createRequire } from "module";
const r = createRequire(import.meta.url);
const pdf = r("pdf-parse");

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
    const query = req.query.query;
    const apiKey = process.env.GOOGLE_PATENT_API_KEY;

    if (!query || !apiKey) {
      return res
        .status(400)
        .json({ error: "Query parameter and API key are required" });
    }

    // 1. Fetch SerpAPI Google Patents results
    const response = await fetch(
      `https://serpapi.com/search.json?engine=google_patents&q=${encodeURIComponent(
        query
      )}&api_key=${apiKey}`
    );

    if (!response.ok) throw new Error(`SerpAPI fetch failed: ${response.statusText}`);

    const result = await response.json();

    // 2. Map required fields + extract text if PDF exists
    const patents = await Promise.all(
      (result.organic_results || []).map(async (entry) => {
        const pdfUrl = entry.pdf ?? null;
        let pdfText = null;

        if (pdfUrl) {
          pdfText = await extractPdfText(pdfUrl);
        }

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
          extracted_text: pdfText
        };
      })
    );

    res.json({ query, count: patents.length, results: patents });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export { handlePatent };
