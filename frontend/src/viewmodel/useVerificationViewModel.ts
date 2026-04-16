import { useEffect, useState } from "react";
import { AnalysisType, ApiKeyStatus, VerificationResult } from "../model/types";
import { VerificationApiService } from "../model/verificationApiService";

const verificationApiService = new VerificationApiService();

export interface VerificationViewModel {
  isSettingsOpen: boolean;
  isSubmitting: boolean;
  isCheckingApiKey: boolean;
  verificationText: string;
  analysisType: AnalysisType;
  errorMessage: string;
  result: VerificationResult | null;
  apiKeyStatus: ApiKeyStatus | null;
  canSubmit: boolean;
  openSettings: () => void;
  closeSettings: () => void;
  setVerificationText: (value: string) => void;
  setAnalysisType: (value: AnalysisType) => void;
  refreshApiKeyStatus: () => Promise<void>;
  verifyContent: () => Promise<void>;
}

export function useVerificationViewModel(): VerificationViewModel {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCheckingApiKey, setIsCheckingApiKey] = useState(false);
  const [verificationText, setVerificationText] = useState("");
  const [analysisType, setAnalysisType] = useState<AnalysisType>("risk");
  const [errorMessage, setErrorMessage] = useState("");
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [apiKeyStatus, setApiKeyStatus] = useState<ApiKeyStatus | null>(null);

  useEffect(() => {
    void refreshApiKeyStatus();
  }, []);

  const refreshApiKeyStatus = async () => {
    setIsCheckingApiKey(true);
    try {
      const status = await verificationApiService.getApiKeyStatus();
      setApiKeyStatus(status);
      setResult(null);
      if (!status.valid) {
        setErrorMessage(status.detail);
      } else {
        setErrorMessage("");
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Could not check backend API key status.";
      setApiKeyStatus({
        configured: false,
        valid: false,
        detail: message,
      });
      setErrorMessage(message);
    } finally {
      setIsCheckingApiKey(false);
    }
  };

  const verifyContent = async () => {
    if (!apiKeyStatus?.valid) {
      setErrorMessage("Configure a valid Gemini API key on the backend before verifying content.");
      setIsSettingsOpen(true);
      return;
    }

    if (verificationText.trim().length < 20) {
      setErrorMessage("Paste at least 20 characters of content to verify.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const verificationResult = await verificationApiService.verifyContent({
        content: verificationText.trim(),
        analysisType,
      });
      setResult(verificationResult);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Verification failed unexpectedly.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isSettingsOpen,
    isSubmitting,
    isCheckingApiKey,
    verificationText,
    analysisType,
    errorMessage,
    result,
    apiKeyStatus,
    canSubmit: Boolean(apiKeyStatus?.valid),
    openSettings: () => setIsSettingsOpen(true),
    closeSettings: () => setIsSettingsOpen(false),
    setVerificationText,
    setAnalysisType,
    refreshApiKeyStatus,
    verifyContent,
  };
}
