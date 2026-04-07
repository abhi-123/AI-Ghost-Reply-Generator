# AI Ghost Reply Generator

Generate **3 short, natural chat replies** (Savage / Funny / Flirty / Professional) for any incoming message — perfect for quick WhatsApp-style comebacks.

---

## Screenshot

<img src="screenshot.png"/>

## 🌐 **Live Demo:** https://ai-ghost-reply-generator.vercel.app/

## What this is

This project is a simple full-stack app:

- **Frontend**: React + Vite UI to paste a message, pick a tone, and copy a reply.
- **Backend**: FastAPI endpoint that calls OpenAI and returns **exactly 3** replies as JSON.

## Features

- **4 tones**: Savage 😏, Funny 😂, Flirty 😉, Professional 🙂
- **One-click copy** for any generated reply
- **Short replies** (intended to be under ~2 lines)
- **Language-aware**: attempts to match the input language (e.g., Hinglish stays Hinglish)

## Tech stack

- **Frontend**: React, Vite
- **Backend**: FastAPI, Uvicorn
- **AI**: OpenAI Chat Completions (configured in `backend/services/ai_service.py`)

## Project structure

```text
AI-Ghost-Reply-Generator/
  src/                      # React frontend
  backend/
    main.py                 # FastAPI app + route
    services/ai_service.py  # OpenAI call + prompt
    models/request_models.py
    requirements.txt
    .env                    # (local) OPENAI_API_KEY
```

## Getting started (local)

### Prerequisites

- **Node.js** (for the frontend)
- **Python 3.10+** (recommended) for the backend
- An **OpenAI API key**

### 1) Backend setup

From the repo root:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Create `backend/.env`:

```bash
OPENAI_API_KEY="YOUR_KEY_HERE"
```

Run the API:

```bash
uvicorn main:app --reload
```

Backend will be available at `http://127.0.0.1:8000`.

### 2) Frontend setup

From the repo root:

```bash
npm install
npm run dev
```

Vite will print the local URL (usually `http://localhost:5173`).

## API

### `POST /generate-replies`

- **Request body**

```json
{
  "message": "bhai tu reply nahi karta 😒",
  "tone": "Savage 😏"
}
```

- **Response**

```json
{
  "data": { "response": ["...", "...", "..."] },
  "success": true
}
```

## Notes / troubleshooting

- **CORS**: the backend currently allows all origins (`allow_origins=["*"]`) for development.
- **Frontend → backend URL**: the React app calls `http://127.0.0.1:8000` (see `src/App.jsx`). If you run the backend elsewhere, update that base URL.
- **Model**: the backend is currently configured to use `gpt-4o-mini`. You can change it in `backend/services/ai_service.py`.
