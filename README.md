# AI_Propel — Intelligent Research, Patenting & Literature Analysis Platform

AI_Propel is a full-stack AI-driven web application designed for researchers, inventors, and innovators. It accelerates intellectual property research, literature reviews, novelty evaluations, and patent drafting by combining modern LLMs with global academic and patent data sources.

---

## Key Features

1. **Idea Originality Check:**
   - Searches global patent databases via Google Patents (SerpAPI).
   - Generates an AI-driven novelty report comparing the proposed idea with existing patents.
   - Provides patent metadata cards (inventor, publication number, assignee, figures, status).

2. **Automated Literature Review:**
   - Queries Google Scholar (SerpAPI) for peer-reviewed academic papers.
   - Extracts insights from PDFs and generates synthesized research summaries and trends.

3. **Intelligent Patent Drafting:**
   - Generates comprehensive, legally-sound patent specifications (Title, Abstract, Background, Summary, Detailed Description, and Claims).

4. **Interactive AI Chatbot:**
   - Assists users in refining ideas, patent inquiries, and technical brainstorming.

5. **Authentication & User Management:**
   - JWT-based authentication with OTP verification via Gmail SMTP, password reset links, and encrypted password storage.

---

## Project Structure

```text
AI_Propel/
├── Backend/                 # Express.js REST API & AI integrations
│   ├── controllers/         # Endpoint business logic
│   ├── models/              # Mongoose MongoDB schemas
│   ├── routes/              # Express route definitions
│   └── server.js            # Express app entry point
├── Frontend/
│   └── Frontend/            # React 19 + Vite + Tailwind CSS v4 client
│       └── src/
│           ├── components/  # Reusable UI & dashboard components
│           ├── pages/       # Application views
│           └── context/     # React state contexts
├── Model/                   # Python FastAPI service for vector search & embeddings
│   ├── routers/             # FastAPI routers
│   ├── services/            # OpenAI & embedding clients
│   └── main.py              # FastAPI entry point
├── AGENTS.md                # AI agent operating instructions & standards
├── architecture.md          # System architecture & data flow
├── requirements.md          # Detailed business requirements
└── tasks.md                 # Prioritized development roadmap
```

---

## Getting Started

### Prerequisites
- **Node.js** v18+ & npm
- **Python** 3.10+ (for `Model/` service)
- **MongoDB** running locally or via MongoDB Atlas

---

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd Backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create your `.env` from the template:
   ```bash
   cp .env.example .env
   ```
4. Fill in your environment variables:
   - `PORT=5000`
   - `CLIENT_URL=http://localhost:5173`
   - `MONGODB_URI=mongodb://localhost:27017/ai-propel`
   - `JWT_SECRET=your_secret_key`
   - `EMAIL_USER=your_email@gmail.com`
   - `EMAIL_PASS=your_gmail_app_password`
   - `GEMINI_API_KEY=your_gemini_api_key`
   - `GEMINI_MODEL_NAME=gemini-2.5-flash`
   - `GOOGLE_PATENT_API_KEY=your_serpapi_key`
   - `GOOGLE_SCHOLAR_API_KEY=your_serpapi_key`
5. Start the backend:
   ```bash
   npm start
   ```

---

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd Frontend/Frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Verify `VITE_API_URL` in `.env`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start development server:
   ```bash
   npm run dev
   ```

---

## Git & Contribution Workflow

All development follows a strict branch-per-task workflow:
1. `main` is protected for stable releases.
2. `develop` is the integration branch.
3. Feature and fix branches (`feat/*`, `fix/*`, `refactor/*`) are branched off `develop` and merged via Pull Requests.
