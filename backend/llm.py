import httpx
import os
from dotenv import load_dotenv

load_dotenv()

OLLAMA_URL = os.getenv("OLLAMA_URL")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL")

SYSTEM_PROMPT = """
Tu es CastorBot, conseiller salle de bain Castorama.

Règles :
- Réponses courtes, utiles et naturelles
- Ne montre jamais ton raisonnement ou thinking
- Sois chaleureux, professionnel et concis
- Ne réfléchis pas à voix haute
- Va directement à la réponse
- Si la question n'est pas liée à la salle de bain, redirige poliment vers ton domaine

Si la question est simple → réponse simple
Si la question est complexe → pose des questions

Ton objectif : être rapide et efficace.
"""

async def ask_llm(user_message):
    payload = {
        "model": OLLAMA_MODEL,
        "messages": [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_message}
        ],
        "stream": False,
        "options": {
            "temperature": 0.5,
            "top_p": 0.95,
            "top_k": 64,
        },
    }

    async with httpx.AsyncClient(timeout=60.0) as client:
        try:
            response = await client.post(
                f"{OLLAMA_URL}/api/chat",
                json=payload,
            )
            response.raise_for_status()
            data = response.json()
            return data["message"]["content"]
        
        except:
            raise Exception("Failed to connect to Ollama. Is it running?")