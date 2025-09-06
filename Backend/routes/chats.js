import express from 'express';
import authMiddleware from '../controllers/authMiddleware.js';
import handleSaveChats from '../controllers/handleSaveChats.js';
import handleGetChats from '../controllers/handleGetChats.js';
const router=express.Router();


router.post('/save-chats',authMiddleware,handleSaveChats);
router.get('/get-chats',authMiddleware,handleGetChats)




export const Chat=router;