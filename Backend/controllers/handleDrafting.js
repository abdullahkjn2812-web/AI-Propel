import { GoogleGenerativeAI } from "@google/generative-ai";

const handleDrafting = async (req, res) => {
    try {
        const { topic, fileText } = req.body;

        if (!topic || !topic.trim()) {
            return res.status(400).json({ error: "Topic/Idea is required" });
        }

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ error: "GEMINI_API_KEY is not configured on the server." });
        }

        const genAI = new GoogleGenerativeAI(apiKey);

        let context = "";
        if (fileText && fileText.length > 0) {
            fileText.forEach((text, index) => {
                context += `Reference Document ${index + 1}: ${text}\n`;
            });
        }

        const finalPrompt = `
        You are an expert Patent Attorney and Technical Writer. 
        Your task is to draft a comprehensive patent application based on the following idea: "${topic}".
        
        ${context ? `Use the following reference documents for additional context:\n${context}` : ""}

        Please structure the patent drafting into these standard sections:
        1. **Title of the Invention**: A concise and descriptive title.
        2. **Abstract**: A brief summary (max 150 words).
        3. **Background of the Invention**: Describe the problem being solved and the current state of technology.
        4. **Summary of the Invention**: A high-level overview of the solution.
        5. **Detailed Description**: Explain the invention in detail, including how it works and its components.
        6. **Claims**: draft at least 3-5 clear and legally-sound patent claims (including one independent claim).

        Use professional, technical, and precise language suitable for a patent filing.
        `;

        const modelName = process.env.GEMINI_MODEL_NAME || "gemini-1.5-flash";
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent(finalPrompt);
        const output = result.response.text();

        return res.json({ output });
    } catch (error) {
        console.error("Drafting Error:", error);
        let errorMessage = "An error occurred while generating the patent draft.";
        const errStr = error?.message || error?.toString() || "";

        if (errStr.includes("429") || errStr.includes("RESOURCE_EXHAUSTED") || errStr.toLowerCase().includes("quota")) {
            errorMessage = "Gemini API rate limit or quota exceeded. Please check your Gemini API quota or wait a few moments before trying again.";
        } else if (errStr.includes("API key not valid") || errStr.includes("API_KEY_INVALID")) {
            errorMessage = "Invalid Gemini API key. Please verify GEMINI_API_KEY in your Backend/.env configuration.";
        } else if (errStr.includes("models/") || errStr.includes("not found")) {
            errorMessage = `The specified model (${process.env.GEMINI_MODEL_NAME}) was not found or is unavailable.`;
        } else if (error?.message) {
            errorMessage = error.message;
        }

        res.status(500).json({ error: errorMessage });
    }
};

export { handleDrafting };
