import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { Authentication } from './routes/authentication.js';
import { Chat } from './routes/chats.js';
import { Gpt } from './routes/gpt.js';
import cookieParser from "cookie-parser";
import { Gemini } from './routes/gemini.js';
import { Patent } from './routes/patent.js';
import { Literature } from './routes/literature.js';
import { Drafting } from './routes/drafting.js';

const app = express();

const corsOptions = {
    origin: process.env.CLIENT_URL,
    optionsSuccessStatus: 200,
    credentials: true,
};
app.use(cors(corsOptions));

app.use(express.json());
app.use(cookieParser());


// MongoDB connection
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-propel';
mongoose.connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));

app.use('/api', Authentication);
app.use('/api', Chat)
app.use('/api', Gpt)
app.use('/api', Gemini)
app.use('/api', Patent)
app.use('/api', Literature)
app.use('/api', Drafting);

// Example route
app.get('/', (req, res) => {
    res.send('Express server with CORS and MongoDB');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});