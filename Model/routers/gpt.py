from fastapi import APIRouter, Depends
from app.models.schemas import ChatRequest, ChatResponse
from app.services.openai_client import run_gpt
from app.utils.security import api_key_guard

router = APIRouter(prefix="/gpt", tags=["gpt"])

@router.post("/run", response_model=ChatResponse)
async def gpt_run(req: ChatRequest, _=Depends(api_key_guard)):
    result = run_gpt(req.task, req.text, req.tone)
    return ChatResponse(result=result)
