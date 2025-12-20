import express from 'express';
import authMiddleware from '../controllers/authMiddleware.js';
import { handlePatent } from '../controllers/handlePatent.js';
const router = express.Router();


router.post("/patent",authMiddleware, handlePatent);


export const Patent = router;

