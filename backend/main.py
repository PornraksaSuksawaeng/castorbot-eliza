from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from llm import ask_llm

app = FastAPI()

class ChatRequest(BaseModel):
    message: str
    user_id: str = "default"

class ChatResponse(BaseModel):
    response: str

@app.get("/")
def root():
    return {"status": "castorbot backend is running"}

@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    if not request.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty")
    
    response = await ask_llm(request.message)
    return ChatResponse(response=response)