import { GoogleGenerativeAI } from "@google/generative-ai";

const handleChatbot = async (req, res) => {
    try {
        const { prompt, fileText } = req.body;
        let finalPrompt = '';
      
        if (!prompt || !prompt.trim()) {
            return res.status(400).json({ error: "Prompt is required" });
        }

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ error: "GEMINI_API_KEY is not configured on the server." });
        }

        const genAI = new GoogleGenerativeAI(apiKey);

        if (fileText && fileText.length > 0) {
            fileText.forEach((text, index) => {
                finalPrompt += `Document ${index + 1} Content: ${text}\n`;
            });
        }
        finalPrompt += prompt;
       
        const modelName = process.env.GEMINI_MODEL_NAME || "gemini-1.5-flash";
        const model = genAI.getGenerativeModel({ model: modelName });
        const response = await model.generateContent(finalPrompt);
        const result = response.response.text();

        return res.json({ output: result });
    } catch (error) {
        console.error("Chatbot Error:", error);
        let errorMessage = "An error occurred while generating the AI response.";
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
}

export { handleChatbot }