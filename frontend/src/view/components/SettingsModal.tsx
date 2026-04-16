import { ApiKeyStatus } from "../../model/types";

interface SettingsModalProps {
  isOpen: boolean;
  apiKeyStatus: ApiKeyStatus | null;
  isCheckingApiKey: boolean;
  onRefresh: () => Promise<void>;
  onClose: () => void;
}

export function SettingsModal({
  isOpen,
  apiKeyStatus,
  isCheckingApiKey,
  onRefresh,
  onClose,
}: SettingsModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 px-4">
      <div className="w-full max-w-xl rounded-[28px] border border-white/70 bg-white p-8 shadow-panel">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">
              Settings
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-ink">Backend Gemini access</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Keep your Gemini key in <code>backend/.env</code> so it never ships to the browser or
              your public GitHub repository.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600 hover:text-slate-900"
          >
            Close
          </button>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
          <p className="font-semibold text-slate-900">How to configure</p>
          <p className="mt-2">
            Copy <code>backend/.env.example</code> to <code>backend/.env</code> and set
            <code> GEMINI_API_KEY=...</code>.
          </p>
          <p className="mt-2 text-slate-600">
            Use a Google AI Studio Gemini API key. It will usually start with <code>AIza</code>.
          </p>
          <p className="mt-3">
            Status:{" "}
            {apiKeyStatus
              ? apiKeyStatus.valid
                ? "Configured and working"
                : apiKeyStatus.detail
              : "Not checked yet"}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onRefresh}
            className="rounded-2xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brandDark"
          >
            {isCheckingApiKey ? "Checking..." : "Check API Key"}
          </button>
        </div>

        <p className="mt-5 text-sm text-slate-500">
          The frontend never stores or sends your Gemini key directly anymore.
        </p>
      </div>
    </div>
  );
}
