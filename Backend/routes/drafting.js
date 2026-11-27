import express from "express";
import authMiddleware from "../controllers/authMiddleware.js";
import { handleDrafting } from "../controllers/handleDrafting.js";

const router = express.Router();

router.post("/drafting", authMiddleware, handleDrafting);

export const Drafting = router;
