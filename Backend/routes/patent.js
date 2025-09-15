import express from 'express';
import authMiddleware from '../controllers/authMiddleware.js';
import { handlePatent } from '../controllers/handlePatent.js';
const router = express.Router();


router.get("/patent", handlePatent);


export const Patent = router;

