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