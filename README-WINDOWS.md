# Windows Quick Start

## One-time setup

1. Install Python from the official installer and make sure `py` works in PowerShell.
2. Install Node.js LTS from `https://nodejs.org/`.

## Easiest way to run

From the project root, use these files:

- `start-backend.cmd`
- `start-frontend.cmd`

You can double-click them or run them from PowerShell:

```powershell
.\start-backend.cmd
.\start-frontend.cmd
```

## Notes

- The backend script creates `backend\.venv` automatically if needed.
- Create `backend\.env` from `backend\.env.example` and add your Google AI Studio Gemini API key before starting the backend. The key should usually start with `AIza`.
- The frontend script installs packages automatically the first time.
- Keep both terminals open while using the app.
- Open `http://localhost:5173` in your browser.
