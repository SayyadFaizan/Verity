import {
  ApiKeyStatus,
  VerificationApiResponse,
  VerificationRequest,
  VerificationResult,
} from "./types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

export class VerificationApiService {
  async getApiKeyStatus(): Promise<ApiKeyStatus> {
    const response = await fetch(`${API_BASE_URL}/api/key-status`);

    if (!response.ok) {
      throw new Error("Could not load backend API key status.");
    }

    return (await response.json()) as ApiKeyStatus;
  }

  async verifyContent(request: VerificationRequest): Promise<VerificationResult> {
    const response = await fetch(`${API_BASE_URL}/api/verify`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        content: request.content,
        analysis_type: request.analysisType,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({ detail: "Unknown error." }));
      const detail =
        typeof errorBody.detail === "string"
          ? errorBody.detail
          : "Verification request failed.";
      throw new Error(detail);
    }

    const payload = (await response.json()) as VerificationApiResponse;
    return {
      summary: payload.summary,
      rawResponse: payload.raw_response,
    };
  }
}
