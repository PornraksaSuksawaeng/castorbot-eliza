from urllib import response
import httpx
import json
import os

OLLAMA_URL = os.getenv("OLLAMA_URL")

OLLAMA_EXTRACT_MODEL = os.getenv("OLLAMA_EXTRACT_MODEL")


async def extract_product_info(user_message: str, state: dict = None):

    prompt = f"""
You are an information extraction system.

Your job is to extract structured product search data from a user message,
taking into account the PREVIOUS STATE.

You MUST merge the new information with the previous state.

---

PREVIOUS STATE:
{json.dumps(state or {"product_type": None, "constraints": {}}, ensure_ascii=False)}

---

USER MESSAGE:
"{user_message}"

---

RULES:

1. If the user adds new constraints → merge them into constraints
2. If the user specifies a product → update product_type
3. If the user does NOT mention product_type → KEEP previous one
4. If information is unclear → keep previous values
5. NEVER return null if previous state exists
6. The message can be incomplete, implicit, or contextual

---

OUTPUT FORMAT (STRICT JSON ONLY):

{{
  "product_type": string or null,
  "constraints": {{
    "width": string (optional),
    "height": string (optional),
    "color": string (optional),
    "style": string (optional)
  }}
}}

---
ACTUAL EXAMPLES:
Message: "douche à l'italienne"
→ {{"product_type": "paroi de douche", "constraints": {{"style": "italienne"}}}}

Message: "robinet noir"
→ {{"product_type": "robinet", "constraints": {{"color": "noir"}}}}

Message: "vasque ronde"
→ {{"product_type": "vasque", "constraints": {{"shape": "ronde"}}}}

Message: "2m"
(previous: paroi italienne)
→ {{"product_type": "paroi de douche", "constraints": {{"style": "italienne", "height": "2m"}}}}


PREVIOUS EXAMPLES:

Previous: {{"product_type": "paroi de douche", "constraints": {{"style": "italienne"}}}}
Message: "en noir et 120cm"
→ {{"product_type": "paroi de douche", "constraints": {{"style": "italienne", "color": "noir", "width": "120cm"}}}}

Previous: {{"product_type": "receveur de douche", "constraints": {{"color": "blanc"}}}}
Message: "finalement noir"
→ {{"product_type": "receveur de douche", "constraints": {{"color": "noir"}}}}

Previous: {{"product_type": "paroi de douche", "constraints": {{"style": "italienne"}}}}
Message: "2 mètres"
→ {{"product_type": "paroi de douche", "constraints": {{"style": "italienne", "height": "2m"}}}}

Previous: null
Message: "bonjour"
→ {{"product_type": null, "constraints": {{}}}}

---

JSON:
"""

    payload = {
        "model": OLLAMA_EXTRACT_MODEL,
        "messages": [{"role": "user", "content": prompt}],
        "stream": False,
        "options": {"temperature": 0, "num_predict": 200},
        "stop": ["\n\n", "```"],
    }

    async with httpx.AsyncClient(timeout=30.0) as client:
        response = await client.post(f"{OLLAMA_URL}/api/chat", json=payload)
        data = response.json()

        try:
            content = data["message"]["content"].strip()
            print("Original extracted content:", content)
            if content.startswith("```"):
                content = content.replace("```json", "").replace("```", "").strip()

            print("Raw extracted content:", content)
            return json.loads(content)
        except:
            print(
                "Failed to extract product info, returning empty context. Response content:",
                data["message"]["content"],
            )
            return {"product_type": None, "constraints": {}}
