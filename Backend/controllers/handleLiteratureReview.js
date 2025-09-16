import { createRequire } from "module";
const r = createRequire(import.meta.url);
const pdf = r("pdf-parse");

const extractPdfText = async (pdfUrl) => {
  try {
    if (!pdfUrl || !pdfUrl.startsWith("http")) {
      console.warn("Invalid PDF URL:", pdfUrl);
      return null;
    }

    const response = await fetch(pdfUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        "Accept": "application/pdf",
        "Referer": new URL(pdfUrl).origin
      }
    });

    if (!response.ok) {
      console.warn("Fetch failed:", pdfUrl, response.status);
      return null;
    }

    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("pdf")) {
      console.warn("Not a real PDF:", contentType, pdfUrl);
      return null;
    }

    const buffer = Buffer.from(await response.arrayBuffer());
    const pdfData = await pdf(buffer).catch(err => {
      console.error("pdf-parse failed:", err.message);
      return null;
    });

    return pdfData?.text || null;
  } catch (err) {
    console.error("extractPdfText error:", pdfUrl, err.message);
    return null;
  }
};

const handleLiteratureReview = async (req, res) => {
  try {
    const { topic } = req.query;
    const apiKey = process.env.GOOGLE_SCHOLAR_API_KEY;

    if (!topic || !apiKey) {
      return res.status(400).json({ message: "Topic and API key are required" });
    }

    const response = await fetch(
      `https://serpapi.com/search?engine=google_scholar&q=${encodeURIComponent(topic)}&api_key=${apiKey}`
    );

    if (!response.ok) {
      return res.status(500).json({ message: "Response error" });
    }

    const data = await response.json();
    const searchInformation = data.search_information || {};
    const organicResults = data.organic_results || [];

    const literatureResults = await Promise.all(
      organicResults.map(async (entry) => {
        const pdfUrl =
          entry.resources?.find((r) => r.file_format === "PDF")?.link || null;
        
        let pdfText = null;
        if (pdfUrl) {
          pdfText = await extractPdfText(pdfUrl);
        }

        const authors =
          entry.publication_info?.authors?.map((a) => a.name).join(", ") || "N/A";

        return {
          position: entry.position,
          title: entry.title,
          result_id: entry.result_id,
          link: entry.link,
          snippet: entry.snippet,
          publication_info: entry.publication_info?.summary || "N/A",
          authors,
          cited_by: entry.inline_links?.cited_by?.total || 0,
          related_pages: entry.inline_links?.related_pages_link || null,
          pdf_text: pdfText
        };
      })
    );

    return res.status(200).json({ searchInformation, literatureResults });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export { handleLiteratureReview };
