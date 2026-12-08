# Development Tasks & Roadmap — AI_Propel

## Working Protocol
- Work in **small, isolated phases**.
- Every task must be developed on its own dedicated Git branch branched from `develop`.
- No branch is merged or pushed without verification and user approval.

---

## Task Backlog

### Phase 1: Security & Auth Hardening (Priority: High)
- [ ] **Task 1.1 — Endpoint Rate Limiting:**
  - Branch: `feat/rate-limiting`
  - Install `express-rate-limit`. Apply rate limiters to `/sign-in`, `/sign-up`, `/otp-send`, `/verify-code`, and `/reset-password` to prevent brute force.
- [ ] **Task 1.2 — OTP Brute-Force & Flood Protection:**
  - Branch: `fix/otp-attempt-limits`
  - Add max failed verification attempts (max 5) on OTP check.
  - Add cooldown period (60 seconds) between OTP resends.
- [ ] **Task 1.3 — Input Validation & Schema Enforcement:**
  - Branch: `feat/input-validation`
  - Add `zod` validation middleware for user registration, login, and prompt payloads. Enforce password complexity (min 8 chars, numbers, uppercase).
- [ ] **Task 1.4 — Security Headers & CORS Sanitization:**
  - Branch: `feat/security-headers`
  - Add `helmet` middleware in `server.js`. Strict CORS whitelist configuration.

---

### Phase 2: Architecture & Service Layer Refactoring (Priority: Medium)
- [ ] **Task 2.1 — Centralized Backend Services:**
  - Branch: `refactor/backend-services`
  - Extract Gemini API calls into `services/geminiService.js`.
  - Extract SerpAPI calls into `services/patentService.js` and `services/scholarService.js`.
- [ ] **Task 2.2 — Global Express Error Handling Middleware:**
  - Branch: `refactor/global-error-handler`
  - Create standard `AppError` class and centralized error-handling middleware in `server.js`. Remove redundant try/catch boilerplate.
- [ ] **Task 2.3 — MongoDB Connection Modernization:**
  - Branch: `refactor/mongo-connection`
  - Remove deprecated options (`useNewUrlParser`, `useUnifiedTopology`). Add graceful shutdown (`SIGINT`, `SIGTERM`) hooks.

---

### Phase 3: Frontend Cleanup & UI Resilience (Priority: Medium)
- [ ] **Task 3.1 — Modularize Dashboard.jsx:**
  - Branch: `refactor/dashboard-modularization`
  - Extract repetitive feature API dispatch logic into a custom hook (`useFeatureChat.js`).
  - Eliminate 150+ lines of duplicated fetch code in `Dashboard.jsx`.
- [ ] **Task 3.2 — Global Auth Context:**
  - Branch: `refactor/auth-context`
  - Centralize user login state, token verification, and logout logic in a `AuthContext.jsx`.
- [ ] **Task 3.3 — ESLint Error Resolution:**
  - Branch: `fix/frontend-linting`
  - Fix all 32 ESLint errors across components (unused vars, empty catch blocks).

---

### Phase 4: Directory Restructuring & Model Integration (Priority: Low / Post-MVP)
- [ ] **Task 4.1 — Directory Flattening:**
  - Branch: `refactor/flatten-frontend-dir`
  - Un-nest `Frontend/Frontend/` to a single clean `frontend/` directory.
- [ ] **Task 4.2 — FastAPI Model Service Integration:**
  - Branch: `feat/fastapi-model-integration`
  - Connect Backend to Python FastAPI for local vector semantic search.
