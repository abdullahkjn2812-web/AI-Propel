import { GoogleGenerativeAI } from "@google/generative-ai";
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const handleChatbot = async (req, res) => {
    const { prompt } = req.body;

    try {
        const model = genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL_NAME });
        const response = await model.generateContent(prompt);
        const result = response.response.text();

        res.json({ output: result });
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

export {handleChatbot}