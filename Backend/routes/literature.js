import express from 'express';
const router = express.Router();
import { handleLiteratureReview } from '../controllers/handleLiteratureReview.js';

router.get("/literature", handleLiteratureReview);


export const Literature = router;