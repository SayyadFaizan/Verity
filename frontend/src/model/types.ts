export type AnalysisType = "accuracy" | "compliance" | "risk";

export interface VerificationRequest {
  content: string;
  analysisType: AnalysisType;
}

export interface VerificationResult {
  summary: string;
  rawResponse: string;
}

export interface VerificationApiResponse {
  summary: string;
  raw_response: string;
}

export interface ApiKeyStatus {
  configured: boolean;
  valid: boolean;
  detail: string;
}
