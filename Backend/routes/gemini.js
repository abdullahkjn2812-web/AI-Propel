import express from "express";
const router = express.Router();
import { handleChatbot } from "../controllers/handleChatbot.js";
import authMiddleware from "../controllers/authMiddleware.js";

router.post("/gemini", authMiddleware, handleChatbot);

export const Gemini = router;
