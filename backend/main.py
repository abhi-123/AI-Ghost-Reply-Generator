from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from models.request_models import GhostReplyRequest
from services.ai_service import generate_reply

app = FastAPI()

# ✅ CORS (React/JS connect)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 🔥 Allow all (for DEV)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.post("/generate-replies")
async def generate_ghost_reply(data: GhostReplyRequest):
    try:
        result = await generate_reply(data.message,data.tone)
        print(result)
        return {
            "data": result,
            "success" : True}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))