import os
from openai import OpenAI
from dotenv import load_dotenv
import json

load_dotenv()
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


def generate_prompt(message,tone):
    return f"""
You are an expert at crafting smart, natural, and context-aware chat replies.

Generate exactly 3 distinct replies for the given message.

Message: "{message}"
Tone: "{tone}"

Instructions:
- Replies must sound natural and human-like (as if sent on WhatsApp or chat)
- Keep each reply short (maximum 2 lines, ideally under 20-25 words)
- Avoid generic, boring, or repetitive responses
- Each reply should feel slightly different in wording or vibe
- Maintain a casual conversational flow — do not sound robotic or overly formal
- Avoid over-creative, dramatic, or exaggerated replies
- Use common conversational phrases
- Do not try too hard to be clever or funny
- Avoid emojis unless they feel very natural for the tone
- Match the language of the input exactly (e.g., Hinglish → Hinglish, English → English)
- Keep replies short and casual (like quick chat replies)
- Prefer Hinglish over formal Hindi when appropriate
- Use everyday phrases.
- Avoid full or grammatically perfect sentences
- Make replies feel typed quickly, not written formally
- Do not use insults related to family, relationships, or personal life
- Avoid rude, abusive, or offensive language
- Keep humor light and safe
- Use casual Gen-Z style language with short, relatable phrases. Keep replies slightly informal and conversational.

Tone Guidelines:
- Funny → light, simple humor (not over the top)
Savage → witty, confident, slightly teasing but NEVER offensive, abusive, or targeting family, relationships, or personal traits.
Keep it playful, not insulting.
- Flirty → subtle, playful, natural (not cheesy)
- Professional → polite, clear, concise, slightly formal

Output Rules:
- Return ONLY a valid JSON array of 3 strings
- Do NOT include numbering
- Do NOT include any explanation or extra text

Format : 
response : [string 1 , string 2 , string 3]
"""


async def generate_reply(message,tone):
    prompt = generate_prompt(message,tone)

    response = client.chat.completions.create(
       model = "gpt-4o-mini",
        messages=[
            {"role": "system", "content": "You are an expert at crafting smart, witty, and context-aware replies for chat messages"},
            {"role": "user", "content": prompt},
        ],
         response_format={"type": "json_object"}
    )
    content = response.choices[0].message.content
    return json.loads(content)