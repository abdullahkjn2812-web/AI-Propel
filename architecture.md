# System Architecture — AI_Propel

## 1. High-Level Architecture Overview

AI_Propel is structured as a decoupled multi-service system comprising a Single Page Application (SPA), an Express API Gateway / Backend, a Python FastAPI microservice for semantic vector search, and a MongoDB persistence layer.

```mermaid
graph TD
    User["End User Browser"]
    Client["React 19 Frontend (Vite)"]
    API["Express.js Backend (Node.js)"]
    DB[(MongoDB Database)]
    FastAPI["Python Model Service (FastAPI)"]
    Gemini["Google Gemini AI (gemini-2.5-flash)"]
    SerpPatents["SerpAPI (Google Patents)"]
    SerpScholar["SerpAPI (Google Scholar)"]

    User -->|Interacts| Client
    Client -->|REST API Requests (JWT Auth)| API
    API -->|Read/Write Chats, Users, Tokens| DB
    API -->|Prompt & Novelty Summarization| Gemini
    API -->|Patent Search Query| SerpPatents
    API -->|Academic Literature Query| SerpScholar
    API -.->|Vector Embeddings & Semantic Search| FastAPI
```

---

## 2. Component Breakdown

### 2.1 Frontend (Presentation Layer)
- **Framework:** React 19 bundled with Vite.
- **Styling:** Tailwind CSS v4, Framer Motion for UI animations, Heroicons & React Icons.
- **Routing:** React Router v7 (`/`, `/dashboard`, `/signin`, `/signup`, `/patent-details`, `/literature-details`).
- **File Parsing (Client-side):** 
  - `react-pdftotext` & `pdfjs-dist` for PDF text extraction.
  - `mammoth` for `.docx` document parsing before upload.

### 2.2 Backend (Application & Business Logic Layer)
- **Framework:** Express.js 5 on Node.js with ES Modules.
- **Authentication:** JWT tokens via Authorization header, Bcrypt for password hashing, 6-digit OTP via Nodemailer SMTP.
- **Routes & Handlers:**
  - `/api/auth/*` (Sign up, Sign in, OTP verification, Password Reset).
  - `/api/patent` (SerpAPI Google Patents search + Gemini comparison report).
  - `/api/literature` (SerpAPI Google Scholar query + Gemini research synthesis).
  - `/api/drafting` (Gemini patent claims and specifications generation).
  - `/api/gemini` (Conversational AI Chatbot).
  - `/api/chats` & `/api/save-chats` (Prompt/Response history persistence).

### 2.3 Python Model Service (Vector & RAG Engine)
- **Framework:** FastAPI running on Uvicorn.
- **Models:** Sentence-Transformers (`all-MiniLM-L6-v2`) for local embedding generation.
- **Vector Store:** FAISS for indexing and similarity search.
- **LLM Integration:** OpenAI API client.

### 2.4 Persistence Layer (MongoDB)
- **Collections:**
  - `users`: User profile, credentials, verification status.
  - `userotps`: Hashed OTP codes with expiration timestamps.
  - `resetPasswordTokens`: Password reset tokens with 1-hour expiration.
  - `chats`: Conversation threads, prompts, and AI outputs per feature.

---

## 3. Recommended Architectural Refactoring

### Current Bottlenecks:
1. **Controllers Violate Separation of Concerns:** Direct SerpAPI fetches, Gemini model calls, and prompt construction all live inside controllers.
2. **Duplicated Dashboard Logic:** `Dashboard.jsx` duplicates API fetch and error-handling code 4 times across features.
3. **Missing Global Error Handler:** Express routes rely on scattered try/catch blocks that return generic 500 errors.

### Target Clean Architecture:
```text
Backend/
├── controllers/    # Pure request/response handling, HTTP status codes
├── services/       # Business logic (GeminiService, PatentService, ScholarService, AuthService)
├── models/         # Mongoose schemas & data integrity rules
├── middlewares/    # Auth, RateLimit, RequestValidator, GlobalErrorHandler
└── routes/         # Express routers mapping endpoints to controllers
```
