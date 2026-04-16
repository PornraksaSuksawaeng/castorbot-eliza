from urllib import response
import httpx
import json
import os

OLLAMA_URL = os.getenv("OLLAMA_URL")

OLLAMA_EXTRACT_MODEL = os.getenv("OLLAMA_EXTRACT_MODEL")


async def extract_product_info(user_message: str):

    prompt = f"""
    Extract product information from the user message.

    Message: "{user_message}"

    Return ONLY valid JSON with:
    - No markdown, no backticks
    - product_type (string or null)
    - constraints (object with keys like width, color, style)

    Examples:

    "je veux une douche italienne 120cm"
    → {{"product_type": "paroi de douche", "constraints": {{"width": "120cm", "style": "italienne"}}}}

    "je veux un receveur noir"
    → {{"product_type": "receveur de douche", "constraints": {{"color": "noir"}}}}

    "bonjour"
    → {{"product_type": null, "constraints": {{}}}}

    JSON:"""

    payload = {
        "model": OLLAMA_EXTRACT_MODEL,
        "messages": [{"role": "user", "content": prompt}],
        "stream": False,
        "options": {"temperature": 0, "num_predict": 80},
    }

    async with httpx.AsyncClient(timeout=30.0) as client:
        response = await client.post(f"{OLLAMA_URL}/api/chat", json=payload)
        data = response.json()

        try:
            content = data["message"]["content"].strip()
            if content.startswith("```"):
                content = content.replace("```json", "").replace("```", "").strip()

            return json.loads(content)
        except:
            return {"product_type": None, "constraints": {}}
