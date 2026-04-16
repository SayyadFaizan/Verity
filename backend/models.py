from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, SecretStr, field_validator


class VerificationRequest(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    content: str = Field(
        ...,
        min_length=20,
        max_length=20000,
        description="Content supplied by the user for AI verification.",
    )
    analysis_type: Literal["accuracy", "compliance", "risk"] = Field(
        default="risk",
        description="Requested analysis mode.",
    )

    @field_validator("content")
    @classmethod
    def reject_empty_content(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("Content cannot be empty.")
        return value


class GeminiApiKeyPayload(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    api_key: SecretStr = Field(..., min_length=20, max_length=256)

    @field_validator("api_key")
    @classmethod
    def validate_api_key(cls, value: SecretStr) -> SecretStr:
        raw_value = value.get_secret_value()
        if any(char.isspace() for char in raw_value):
            raise ValueError("API key must not contain whitespace.")
        if not raw_value.startswith("AIza"):
            raise ValueError("Gemini API key must start with 'AIza'.")
        return value


class VerificationResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    summary: str
    raw_response: str


class ApiKeyStatusResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    configured: bool
    valid: bool
    detail: str
