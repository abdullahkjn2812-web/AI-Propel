import express from 'express';
const router = express.Router();
import { handleLiteratureReview } from '../controllers/handleLiteratureReview.js';
import authMiddleware from "../controllers/authMiddleware.js";


router.post("/literature", handleLiteratureReview);


export const Literature = router;