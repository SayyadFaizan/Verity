import os
from pathlib import Path

from fastapi import FastAPI, HTTPException, status
from fastapi.concurrency import run_in_threadpool
from fastapi.middleware.cors import CORSMiddleware
from google import genai
from google.genai import errors as genai_errors
from pydantic import ValidationError

from models import ApiKeyStatusResponse, GeminiApiKeyPayload, VerificationRequest, VerificationResponse


app = FastAPI(
    title="Verity API",
    version="0.1.0",
    description="AI-powered verification backend for the Verity prototype.",
)


def load_env_file() -> None:
    env_path = Path(__file__).with_name(".env")
    if not env_path.exists():
        return

    for line in env_path.read_text(encoding="utf-8").splitlines():
        stripped_line = line.strip()
        if not stripped_line or stripped_line.startswith("#") or "=" not in stripped_line:
            continue

        key, value = stripped_line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


load_env_file()

FRONTEND_ORIGIN = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3-flash-preview")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_ORIGIN],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


def get_configured_api_key() -> str:
    raw_api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not raw_api_key:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Gemini API key is not configured on the backend.",
        )

    try:
        payload = GeminiApiKeyPayload(api_key=raw_api_key)
    except ValidationError as exc:
        message = exc.errors()[0]["msg"] if exc.errors() else "Invalid Gemini API key."
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"Configured Gemini API key is invalid: {message}",
        ) from exc

    return payload.api_key.get_secret_value()


def build_prompt(content: str, analysis_type: str) -> str:
    return f"""
You are Verity, a B2B verification analyst. Review the user's content for {analysis_type}.

Return a concise markdown report with these sections:
1. Executive Summary
2. Verified Signals
3. Risks / Issues
4. Recommended Next Actions

User Content:
{content}
""".strip()


@app.get("/health")
def healthcheck() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/key-status", response_model=ApiKeyStatusResponse)
async def key_status() -> ApiKeyStatusResponse:
    try:
        api_key = get_configured_api_key()
    except HTTPException as exc:
        return ApiKeyStatusResponse(
            configured=False,
            valid=False,
            detail=str(exc.detail),
        )

    try:
        await run_in_threadpool(validate_api_key, api_key)
    except genai_errors.ClientError as exc:
        return ApiKeyStatusResponse(
            configured=True,
            valid=False,
            detail=f"Gemini rejected the configured key: {exc}",
        )
    except Exception as exc:  # pragma: no cover - defensive boundary for prototype
        return ApiKeyStatusResponse(
            configured=True,
            valid=False,
            detail=f"Could not validate the configured key: {exc}",
        )

    return ApiKeyStatusResponse(
        configured=True,
        valid=True,
        detail="Backend Gemini API key is configured and accepted by Gemini.",
    )


@app.post("/api/verify", response_model=VerificationResponse)
async def verify_content(request: VerificationRequest) -> VerificationResponse:
    api_key = get_configured_api_key()
    prompt = build_prompt(request.content, request.analysis_type)

    try:
        response = await run_in_threadpool(generate_verification, api_key, prompt)
    except genai_errors.ClientError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Gemini rejected the request: {exc}",
        ) from exc
    except Exception as exc:  # pragma: no cover - defensive boundary for prototype
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"Verification failed: {exc}",
        ) from exc

    return VerificationResponse(
        summary="Verification completed successfully.",
        raw_response=response,
    )


def generate_verification(api_key: str, prompt: str) -> str:
    client = genai.Client(api_key=api_key)
    response = client.models.generate_content(
        model=GEMINI_MODEL,
        contents=prompt,
    )
    return response.text or "No analysis was returned by Gemini."


def validate_api_key(api_key: str) -> None:
    client = genai.Client(api_key=api_key)
    client.models.generate_content(
        model=GEMINI_MODEL,
        contents="Reply with OK.",
    )
