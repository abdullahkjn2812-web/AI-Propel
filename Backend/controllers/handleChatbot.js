import { GoogleGenerativeAI } from "@google/generative-ai";
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);


const handleChatbot = async (req, res) => {
    try {
        const { prompt, fileText } = req.body;
        let finalPrompt = '';
      
        if (!prompt) {
            return res.status(400).json({ error: "Prompt is required" });
        }

        if (fileText && fileText.length > 0) {
            fileText.forEach((text, index) => {
                finalPrompt += `Document ${index + 1} Content: ${text}\n`;
            })
        }
        finalPrompt += prompt;
       
        const model = genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL_NAME });
        const response = await model.generateContent(finalPrompt);
        const result = response.response.text();

        return res.json({ output: result });
    } catch (error) {
        console.error("Error:", error);
        
        res.status(500).json({ error: "Internal Server Error" });
    }
}

export { handleChatbot }