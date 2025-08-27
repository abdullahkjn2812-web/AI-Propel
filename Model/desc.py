# Project: ai-propel-ai-service
# A production-ready FastAPI service providing:
#  - GPT-4-powered chatbot, drafting, summarization
#  - Patent vector search using FAISS + SentenceTransformers
#  - Novelty validation ML model (PyTorch) over embeddings + similarity features
#  - Dockerized deployment + health checks + unit tests
#
# ─────────────────────────────────────────────────────────────────────────────
# Folder Structure
# ─────────────────────────────────────────────────────────────────────────────
# ai-propel-ai-service/
# ├── app/
# │   ├── __init__.py
# │   ├── main.py                # FastAPI entrypoint
# │   ├── config.py              # Env config
# │   ├── deps.py                # Common dependencies
# │   ├── routers/
# │   │   ├── __init__.py
# │   │   ├── gpt.py             # Chat, draft, summarize endpoints
# │   │   ├── search.py          # Embed, index, search endpoints
# │   │   └── validate.py        # Novelty validation endpoint
# │   ├── services/
# │   │   ├── openai_client.py   # GPT client wrapper
# │   │   ├── embeddings.py      # SentenceTransformer singleton
# │   │   ├── faiss_index.py     # FAISS index manager (persistable)
# │   │   └── validator.py       # PyTorch model + inference
# │   ├── models/
# │   │   ├── schemas.py         # Pydantic request/response models
# │   │   └── torch_model.py     # PyTorch model definition
# │   └── utils/
# │       ├── logger.py          # Structured logging
# │       └── security.py        # Simple API key auth middleware (optional)
# ├── data/
# │   ├── patents.jsonl          # (sample) patent texts to seed index
# │   └── faiss/
# │       ├── index.bin          # persisted FAISS index (generated)
# │       └── meta.json          # id->doc mapping, model info
# ├── tests/
# │   ├── test_health.py
# │   ├── test_gpt.py
# │   ├── test_search.py
# │   └── test_validate.py
# ├── .env.example
# ├── requirements.txt
# ├── Dockerfile
# ├── docker-compose.yml
# └── README.md
#
# ─────────────────────────────────────────────────────────────────────────────
# app/config.py
# ─────────────────────────────────────────────────────────────────────────────
import os
from pydantic import BaseModel

class Settings(BaseModel):
    APP_NAME: str = os.getenv("APP_NAME", "AI Propel AI Service")
    ENV: str = os.getenv("ENV", "dev")
    HOST: str = os.getenv("HOST", "0.0.0.0")
    PORT: int = int(os.getenv("PORT", "8000"))

    # OpenAI
    OPENAI_API_KEY: str | None = os.getenv("OPENAI_API_KEY")
    OPENAI_MODEL: str = os.getenv("OPENAI_MODEL", "gpt-4o-mini")  # change to gpt-4 if you have access
    OPENAI_TIMEOUT: int = int(os.getenv("OPENAI_TIMEOUT", "60"))

    # Embeddings
    SENTENCE_MODEL: str = os.getenv("SENTENCE_MODEL", "sentence-transformers/all-MiniLM-L6-v2")

    # FAISS persistence
    FAISS_DIR: str = os.getenv("FAISS_DIR", "data/faiss")
    FAISS_INDEX_FILE: str = os.path.join(FAISS_DIR, "index.bin")
    FAISS_META_FILE: str = os.path.join(FAISS_DIR, "meta.json")

    # Security (optional)
    API_KEY: str | None = os.getenv("SERVICE_API_KEY")

settings = Settings()

# ─────────────────────────────────────────────────────────────────────────────
# app/utils/logger.py
# ─────────────────────────────────────────────────────────────────────────────
import logging, sys

logger = logging.getLogger("ai-propel")
handler = logging.StreamHandler(sys.stdout)
formatter = logging.Formatter("%(asctime)s %(levelname)s [%(name)s] %(message)s")
handler.setFormatter(formatter)
logger.addHandler(handler)
logger.setLevel(logging.INFO)

# ─────────────────────────────────────────────────────────────────────────────
# app/utils/security.py (simple header key auth; attach as dependency if desired)
# ─────────────────────────────────────────────────────────────────────────────
from fastapi import Header, HTTPException, status
from .logger import logger
from app.config import settings

async def api_key_guard(x_api_key: str | None = Header(default=None)):
    if settings.API_KEY and x_api_key != settings.API_KEY:
        logger.warning("Unauthorized request blocked")
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid API key")

# ─────────────────────────────────────────────────────────────────────────────
# app/models/torch_model.py
# ─────────────────────────────────────────────────────────────────────────────
import torch
import torch.nn as nn

class IdeaValidatorNet(nn.Module):
    """Simple MLP over embedding + similarity features.
    Input: [embedding_dim + similarity_features]
    Output: 2 logits -> [similar, novel]
    """
    def __init__(self, in_dim: int, hidden: int = 128):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(in_dim, hidden),
            nn.ReLU(),
            nn.Linear(hidden, 2)
        )

    def forward(self, x):
        return self.net(x)

# ─────────────────────────────────────────────────────────────────────────────
# app/models/schemas.py
# ─────────────────────────────────────────────────────────────────────────────
from pydantic import BaseModel, Field
from typing import List, Optional

class ChatRequest(BaseModel):
    task: str = Field(description="chat | draft | summarize")
    text: str
    tone: Optional[str] = None

class ChatResponse(BaseModel):
    result: str

class EmbedRequest(BaseModel):
    texts: List[str]

class EmbedResponse(BaseModel):
    vectors: List[List[float]]

class IndexRequest(BaseModel):
    documents: List[str]  # patent abstracts/claims
    ids: Optional[List[str]] = None

class SearchRequest(BaseModel):
    query: str
    k: int = 5

class SearchHit(BaseModel):
    id: str
    text: str
    distance: float

class SearchResponse(BaseModel):
    hits: List[SearchHit]

class ValidateRequest(BaseModel):
    idea: str

class ValidateResponse(BaseModel):
    novelty_score: float  # 0..1 (higher = more novel)
    verdict: str          # "novel" | "similar"
    neighbors: List[SearchHit]

# ─────────────────────────────────────────────────────────────────────────────
# app/services/openai_client.py
# ─────────────────────────────────────────────────────────────────────────────
from app.config import settings
from app.utils.logger import logger

try:
    from openai import OpenAI
    _client = OpenAI(api_key=settings.OPENAI_API_KEY) if settings.OPENAI_API_KEY else None
except Exception as e:
    logger.warning(f"OpenAI client not initialized: {e}")
    _client = None

PROMPTS = {
    "chat": "You are an expert IP assistant. Be clear, concise, and practical.\nUser: {text}",
    "draft": (
        "You are a senior patent attorney. Draft a strong independent claim and 3 dependent claims "
        "for the following invention. Use clear legal structure.\nInvention: {text}"
    ),
    "summarize": (
        "Summarize the following research into: problem, methods, key findings, gaps, and possible "
        "novel angles for patenting. Keep it brief and bullet-pointed.\nText: {text}"
    ),
}

def run_gpt(task: str, text: str, tone: str | None = None) -> str:
    assert task in PROMPTS, "invalid task"
    if _client is None:
        return "[OpenAI not configured: set OPENAI_API_KEY]"

    prompt = PROMPTS[task].format(text=text)
    if tone:
        prompt += f"\nTone preference: {tone}"

    chat = _client.chat.completions.create(
        model=settings.OPENAI_MODEL,
        messages=[{"role": "user", "content": prompt}],
        temperature=0.3,
        timeout=settings.OPENAI_TIMEOUT,
        max_tokens=700,
    )
    return chat.choices[0].message.content.strip()

# ─────────────────────────────────────────────────────────────────────────────
# app/services/embeddings.py
# ─────────────────────────────────────────────────────────────────────────────
from sentence_transformers import SentenceTransformer
from app.config import settings
from functools import lru_cache

@lru_cache(maxsize=1)
def get_embedder() -> SentenceTransformer:
    return SentenceTransformer(settings.SENTENCE_MODEL)

# ─────────────────────────────────────────────────────────────────────────────
# app/services/faiss_index.py
# ─────────────────────────────────────────────────────────────────────────────
import os, json
import numpy as np
import faiss
from app.config import settings
from app.services.embeddings import get_embedder
from app.utils.logger import logger

class PatentIndex:
    def __init__(self):
        self.embedder = get_embedder()
        self.dim = self.embedder.get_sentence_embedding_dimension()
        self.index = faiss.IndexFlatL2(self.dim)
        self.docs: list[str] = []
        self.ids: list[str] = []
        self._load()

    def _persist(self):
        os.makedirs(settings.FAISS_DIR, exist_ok=True)
        faiss.write_index(self.index, settings.FAISS_INDEX_FILE)
        with open(settings.FAISS_META_FILE, "w", encoding="utf-8") as f:
            json.dump({"ids": self.ids, "docs": self.docs, "model": settings.SENTENCE_MODEL}, f)
        logger.info("FAISS index persisted")

    def _load(self):
        if os.path.exists(settings.FAISS_INDEX_FILE) and os.path.exists(settings.FAISS_META_FILE):
            self.index = faiss.read_index(settings.FAISS_INDEX_FILE)
            meta = json.load(open(settings.FAISS_META_FILE, "r", encoding="utf-8"))
            self.ids, self.docs = meta["ids"], meta["docs"]
            logger.info("FAISS index loaded from disk")

    def embed(self, texts: list[str]) -> np.ndarray:
        return self.embedder.encode(texts, convert_to_numpy=True, normalize_embeddings=False)

    def add(self, documents: list[str], ids: list[str] | None = None):
        vecs = self.embed(documents)
        self.index.add(vecs)
        self.docs.extend(documents)
        if ids is None:
            ids = [str(len(self.ids) + i) for i in range(len(documents))]
        self.ids.extend(ids)
        self._persist()
        return ids

    def search(self, query: str, k: int = 5):
        qv = self.embed([query])
        D, I = self.index.search(qv, k)
        hits = []
        for rank, idx in enumerate(I[0]):
            if idx == -1 or idx >= len(self.docs):
                continue
            hits.append({
                "id": self.ids[idx],
                "text": self.docs[idx],
                "distance": float(D[0][rank])
            })
        return hits

patent_index = PatentIndex()

# ─────────────────────────────────────────────────────────────────────────────
# app/services/validator.py
# ─────────────────────────────────────────────────────────────────────────────
import torch
import numpy as np
from app.models.torch_model import IdeaValidatorNet
from app.services.embeddings import get_embedder
from app.services.faiss_index import patent_index

class ValidatorService:
    def __init__(self):
        self.embedder = get_embedder()
        # Features: embedding_dim (e.g., 384) + 2 similarity stats (min, mean distance)
        self.in_dim = self.embedder.get_sentence_embedding_dimension() + 2
        self.model = IdeaValidatorNet(self.in_dim)
        self.model.eval()

    def _features(self, idea: str):
        # Embedding
        emb = self.embedder.encode([idea], convert_to_numpy=True)[0]
        # FAISS neighbors
        hits = patent_index.search(idea, k=5)
        dists = np.array([h["distance"] for h in hits], dtype=np.float32) if hits else np.array([1.0], dtype=np.float32)
        sim_feats = np.array([dists.min(), dists.mean()]) if dists.size > 1 else np.array([dists[0], dists[0]])
        # Concatenate
        feats = np.concatenate([emb.astype(np.float32), sim_feats]).reshape(1, -1)
        return feats, hits

    @torch.no_grad()
    def infer(self, idea: str):
        x, hits = self._features(idea)
        x = torch.tensor(x)
        logits = self.model(x)
        probs = torch.softmax(logits, dim=1).cpu().numpy()[0]
        # probs: [similar, novel]
        novelty = float(probs[1])
        verdict = "novel" if novelty >= 0.5 else "similar"
        return novelty, verdict, hits

validator_service = ValidatorService()

# ─────────────────────────────────────────────────────────────────────────────
# app/routers/gpt.py
# ─────────────────────────────────────────────────────────────────────────────
from fastapi import APIRouter, Depends
from app.models.schemas import ChatRequest, ChatResponse
from app.services.openai_client import run_gpt
from app.utils.security import api_key_guard

router = APIRouter(prefix="/gpt", tags=["gpt"])

@router.post("/run", response_model=ChatResponse)
async def gpt_run(req: ChatRequest, _=Depends(api_key_guard)):
    result = run_gpt(req.task, req.text, req.tone)
    return ChatResponse(result=result)

# ─────────────────────────────────────────────────────────────────────────────
# app/routers/search.py
# ─────────────────────────────────────────────────────────────────────────────
from fastapi import APIRouter, Depends
from app.models.schemas import EmbedRequest, EmbedResponse, IndexRequest, SearchRequest, SearchResponse, SearchHit
from app.services.faiss_index import patent_index
from app.utils.security import api_key_guard

router = APIRouter(prefix="/search", tags=["search"])

@router.post("/embed", response_model=EmbedResponse)
async def embed(req: EmbedRequest, _=Depends(api_key_guard)):
    vecs = patent_index.embed(req.texts)
    return EmbedResponse(vectors=vecs.tolist())

@router.post("/index")
async def index_docs(req: IndexRequest, _=Depends(api_key_guard)):
    ids = patent_index.add(req.documents, req.ids)
    return {"indexed": len(ids), "ids": ids}

@router.post("/query", response_model=SearchResponse)
async def query(req: SearchRequest, _=Depends(api_key_guard)):
    hits = patent_index.search(req.query, req.k)
    return SearchResponse(hits=[SearchHit(**h) for h in hits])

# ─────────────────────────────────────────────────────────────────────────────
# app/routers/validate.py
# ─────────────────────────────────────────────────────────────────────────────
from fastapi import APIRouter, Depends
from app.models.schemas import ValidateRequest, ValidateResponse, SearchHit
from app.services.validator import validator_service
from app.utils.security import api_key_guard

router = APIRouter(prefix="/validate", tags=["validate"])

@router.post("/idea", response_model=ValidateResponse)
async def validate_idea(req: ValidateRequest, _=Depends(api_key_guard)):
    score, verdict, hits = validator_service.infer(req.idea)
    return ValidateResponse(novelty_score=score, verdict=verdict, neighbors=[SearchHit(**h) for h in hits])

# ─────────────────────────────────────────────────────────────────────────────
# app/deps.py (health & root)
# ─────────────────────────────────────────────────────────────────────────────
from fastapi import APIRouter
from app.config import settings

router = APIRouter()

@router.get("/health")
async def health():
    return {"status": "ok", "app": settings.APP_NAME, "env": settings.ENV}

# ─────────────────────────────────────────────────────────────────────────────
# app/main.py
# ─────────────────────────────────────────────────────────────────────────────
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.routers import gpt, search, validate
from app.deps import router as base_router

app = FastAPI(title=settings.APP_NAME)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(base_router)
app.include_router(gpt.router)
app.include_router(search.router)
app.include_router(validate.router)

# ─────────────────────────────────────────────────────────────────────────────
# .env.example
# ─────────────────────────────────────────────────────────────────────────────
"""
# Copy to .env and fill values
ENV=dev
HOST=0.0.0.0
PORT=8000

# OpenAI
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini
OPENAI_TIMEOUT=60

# Embeddings
SENTENCE_MODEL=sentence-transformers/all-MiniLM-L6-v2

# FAISS
FAISS_DIR=data/faiss

# Security
SERVICE_API_KEY=change-me
"""

# ─────────────────────────────────────────────────────────────────────────────
# requirements.txt
# ─────────────────────────────────────────────────────────────────────────────
"""
fastapi==0.111.0
uvicorn[standard]==0.30.1
pydantic==2.7.4
python-dotenv==1.0.1
openai>=1.30.0
sentence-transformers==2.7.0
faiss-cpu==1.8.0.post1
numpy==1.26.4
torch==2.3.1
httpx==0.27.0
"""

# ─────────────────────────────────────────────────────────────────────────────
# Dockerfile
# ─────────────────────────────────────────────────────────────────────────────
"""
FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app

RUN apt-get update && apt-get install -y build-essential && rm -rf /var/lib/apt/lists/*

COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
"""

# ─────────────────────────────────────────────────────────────────────────────
# docker-compose.yml
# ─────────────────────────────────────────────────────────────────────────────
"""
version: "3.9"
services:
  ai:
    build: .
    env_file: .env
    ports:
      - "8000:8000"
    volumes:
      - ./data:/app/data
"""

# ─────────────────────────────────────────────────────────────────────────────
# data/patents.jsonl  (sample seed file; one JSON per line)
# ─────────────────────────────────────────────────────────────────────────────
"""
{"id": "p1", "text": "A method for autonomous drone navigation in urban canyons using multi-sensor fusion."}
{"id": "p2", "text": "A device for water purification using capacitive deionization with graphene electrodes."}
{"id": "p3", "text": "An AI system for medical diagnosis from radiology images using transformer backbones."}
"""

# ─────────────────────────────────────────────────────────────────────────────
# tests/test_health.py
# ─────────────────────────────────────────────────────────────────────────────
"""
from fastapi.testclient import TestClient
from app.main import app

def test_health():
    c = TestClient(app)
    r = c.get("/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"
"""

# ─────────────────────────────────────────────────────────────────────────────
# tests/test_search.py (smoke)
# ─────────────────────────────────────────────────────────────────────────────
"""
from fastapi.testclient import TestClient
from app.main import app

def test_embed_and_index_and_query(monkeypatch):
    c = TestClient(app)
    # embed
    r = c.post("/search/embed", json={"texts": ["test document one"]}, headers={"x-api-key": "change-me"})
    assert r.status_code in (200, 401)  # if API key not set it might be unauthorized
"""

# ─────────────────────────────────────────────────────────────────────────────
# tests/test_gpt.py (optional; skips if no key)
# ─────────────────────────────────────────────────────────────────────────────
"""
import os
import pytest
from fastapi.testclient import TestClient
from app.main import app

def test_gpt_smoke():
    if not os.getenv("OPENAI_API_KEY"):
        pytest.skip("OpenAI key not set")
    c = TestClient(app)
    r = c.post("/gpt/run", json={"task": "chat", "text": "Hello!"}, headers={"x-api-key": os.getenv("SERVICE_API_KEY", "")})
    assert r.status_code == 200
    assert "result" in r.json()
"""

# ─────────────────────────────────────────────────────────────────────────────
# tests/test_validate.py (smoke)
# ─────────────────────────────────────────────────────────────────────────────
"""
from fastapi.testclient import TestClient
from app.main import app

def test_validate_smoke():
    c = TestClient(app)
    r = c.post("/validate/idea", json={"idea": "AI for healthcare diagnostics"}, headers={"x-api-key": "change-me"})
    assert r.status_code in (200, 401)
"""

# ─────────────────────────────────────────────────────────────────────────────
# README.md  (quick start)
# ─────────────────────────────────────────────────────────────────────────────
"""
# AI Propel – AI Service (FastAPI + GPT-4 + FAISS + PyTorch)

## ✨ Features
- **/gpt/run** – GPT-4 chatbot, drafting, summarization
- **/search/embed** – Generate sentence embeddings
- **/search/index** – Add documents to FAISS
- **/search/query** – Search nearest patents
- **/validate/idea** – Novelty scoring (0..1) + verdict + nearest neighbors
- **/health** – Health check

## 🧰 Tech Stack
FastAPI, OpenAI (GPT-4 family), SentenceTransformers, FAISS, PyTorch, Docker

## 🚀 Quick Start (Local)
```bash
python -m venv .venv && source .venv/bin/activate  # Windows: .venv\\Scripts\\activate
pip install -r requirements.txt
cp .env.example .env && nano .env  # add OPENAI_API_KEY, set SERVICE_API_KEY
mkdir -p data/faiss
uvicorn app.main:app --reload --port 8000
```

### Seed index (optional)
```bash
python - <<'PY'
import json, requests
from pathlib import Path

# read sample patents
rows=[json.loads(l) for l in Path('data/patents.jsonl').read_text().splitlines()]
texts=[r['text'] for r in rows]
ids=[r['id'] for r in rows]

import os
API=os.getenv('API','http://localhost:8000')
KEY=os.getenv('SERVICE_API_KEY','change-me')

r=requests.post(f"{API}/search/index", json={"documents": texts, "ids": ids}, headers={"x-api-key": KEY})
print(r.status_code, r.text)
PY
```

### Example calls
```bash
# 1) Chat
curl -s -X POST http://localhost:8000/gpt/run \
  -H 'Content-Type: application/json' -H 'x-api-key: change-me' \
  -d '{"task":"chat","text":"What makes a strong patent claim?"}'

# 2) Search
curl -s -X POST http://localhost:8000/search/query \
  -H 'Content-Type: application/json' -H 'x-api-key: change-me' \
  -d '{"query":"AI for healthcare diagnostics","k":3}'

# 3) Validate
curl -s -X POST http://localhost:8000/validate/idea \
  -H 'Content-Type: application/json' -H 'x-api-key: change-me' \
  -d '{"idea":"Transformer-based chest X-ray triage system"}'
```

## 🐳 Docker
```bash
cp .env.example .env
mkdir -p data/faiss
docker compose up --build
```

## 🔐 Security
All endpoints expect `x-api-key` when `SERVICE_API_KEY` is set. Use HTTPS in production (front a reverse proxy like Nginx/ALB with TLS).

## 🧪 Tests
```bash
pytest -q
```

## 📌 Notes
- The validator model is initialized with random weights (no training). Replace with your trained weights or implement a training script using your labeled dataset.
- FAISS index is persisted under `data/faiss/`. Clear those files to rebuild the index.
- Change `OPENAI_MODEL` to `gpt-4` or `gpt-4o` if you have access.
"""

## Implementation Details
# What you can do right now

# Put your OpenAI API key into .env (use the .env.example as a template).

# Run locally with uvicorn or spin up with docker compose up --build.

# Seed the FAISS index using the sample data/patents.jsonl.

# Hit these endpoints:

# POST /gpt/run → chat/draft/summarize (GPT-4)

# POST /search/index → add patents to vector index

# POST /search/query → retrieve similar patents

# POST /validate/idea → novelty score + nearest neighbors

# GET /health → health check