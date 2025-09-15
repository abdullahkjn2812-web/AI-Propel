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
    const response = await client.responses.create({
      model: "gpt-5",
      input: prompt,
    });

    res.json({ output: response.output_text });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


export const Gpt=router;