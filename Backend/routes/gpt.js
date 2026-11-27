import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
const router=express.Router();
import OpenAI from "openai";
const client = new OpenAI({apiKey:process.env.OPENAI_API_KEY});



router.post('/gpt', async (req, res) => {
  const { prompt } = req.body;

  try {
    console.log(prompt)
    const response = await client.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
    });

    res.json({ output: response.choices[0].message.content });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


export const Gpt=router;