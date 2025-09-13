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