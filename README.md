# Verity

Verity is a functional B2B SaaS prototype for AI-assisted verification. Users paste content into the React frontend, and a FastAPI backend validates the request and calls Google Gemini through the `google-genai` SDK using a server-side API key from `backend/.env`.

## Folder Structure

```text
Verity/
├── backend/
│   ├── main.py
│   ├── models.py
│   └── requirements.txt
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   ├── vite.config.ts
│   └── src/
│       ├── App.tsx
│       ├── main.tsx
│       ├── model/
│       ├── styles/
│       ├── view/
│       └── viewmodel/
└── README.md
```

## Backend Setup

1. Create and activate a virtual environment:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
```

2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Create `backend/.env` from the example file and add your Gemini key:

```bash
copy .env.example .env
```

4. Start the API:

```bash
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The backend only accepts browser requests from `http://localhost:5173`.

## Frontend Setup

1. Install dependencies:

```bash
cd frontend
npm install
```

2. Start the Vite dev server:

```bash
npm run dev
```

3. Open `http://localhost:5173`, use **Settings** to check backend API key status, paste content into the verification form, and run the analysis.

## Security Notes

- Gemini API keys stay on the backend in `backend/.env`, which is ignored by Git.
- The frontend only calls your backend and never stores or sends the Gemini key directly.
- FastAPI validates both the request body and the configured Gemini key format with Pydantic.
- AI output is converted from Markdown and sanitized with `DOMPurify` before rendering.
