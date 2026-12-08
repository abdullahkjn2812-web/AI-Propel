# Business Requirements — AI_Propel

## 1. Product Vision
AI_Propel provides an integrated workspace for researchers, inventors, and IP attorneys to validate idea novelty, explore prior art, conduct literature reviews, and draft professional patent applications with AI assistance.

---

## 2. Functional Requirements

### 2.1 Authentication & User Lifecycle
- **REQ-AUTH-01:** Users must be able to register with username, email, password, and confirm password.
- **REQ-AUTH-02:** Email verification via a 6-digit time-based OTP sent to the user's email.
- **REQ-AUTH-03:** Passwords must be securely hashed using bcrypt prior to database storage.
- **REQ-AUTH-04:** Secure login with JWT issuance (1-day expiration).
- **REQ-AUTH-05:** Password reset via time-limited email link (1-hour expiration) and token verification.

### 2.2 Feature 0: Idea Originality Check
- **REQ-PAT-01:** User inputs an invention idea via text and/or uploaded files (`.pdf`, `.docx`).
- **REQ-PAT-02:** Backend queries SerpAPI Google Patents for matching prior art.
- **REQ-PAT-03:** AI analyzes the query against existing patents and outputs a structured novelty report (summary, novelty assessment, overlap analysis, references).
- **REQ-PAT-04:** User can open a dedicated detailed view (`/patent-details`) displaying full patent metadata, thumbnails, figures, and publication links.

### 2.3 Feature 1: Automated Literature Review
- **REQ-LIT-01:** User submits a research topic or problem statement.
- **REQ-LIT-02:** Backend searches Google Scholar via SerpAPI for relevant academic publications.
- **REQ-LIT-03:** System attempts PDF text extraction from direct resource links.
- **REQ-LIT-04:** AI generates a literature review synthesizing trends, key findings, and research gaps.
- **REQ-LIT-05:** Detailed view (`/literature-details`) shows citations, authors, publication metadata, and direct paper links.

### 2.4 Feature 2: Intelligent Patent Drafting
- **REQ-DFT-01:** User provides an invention description and optional reference context documents.
- **REQ-DFT-02:** AI generates a complete patent filing specification with standardized sections:
  1. Title of the Invention
  2. Abstract (max 150 words)
  3. Background of the Invention
  4. Summary of the Invention
  5. Detailed Description
  6. Patent Claims (at least 3-5 claims, including 1 independent claim)
- **REQ-DFT-03:** Output must be rendered cleanly with Markdown and syntax highlighting where applicable.

### 2.5 Feature 3: Interactive AI Chatbot
- **REQ-CHAT-01:** Conversational interface supporting multi-turn questions about patents, IP laws, and technical refining.
- **REQ-CHAT-02:** Context injection from user-uploaded PDF/DOCX files.

### 2.6 Chat History & Persistence
- **REQ-HIST-01:** User prompts and bot responses must persist in MongoDB per user and per feature.
- **REQ-HIST-02:** Previous chat threads must be accessible and reloadable from the sidebar.

---

## 3. Non-Functional Requirements
- **Performance:** Response times for initial AI streaming/fetching under 10 seconds.
- **Reliability:** Graceful error messages when third-party APIs (Gemini, SerpAPI) hit rate limits or return 4xx/5xx errors.
- **Security:** Zero credential leaks, rate-limited auth endpoints, sanitized user inputs.
