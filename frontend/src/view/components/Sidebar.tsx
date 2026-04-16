import { ApiKeyStatus } from "../../model/types";

interface SidebarProps {
  apiKeyStatus: ApiKeyStatus | null;
  onOpenSettings: () => void;
}

export function Sidebar({ apiKeyStatus, onOpenSettings }: SidebarProps) {
  const isConfigured = Boolean(apiKeyStatus?.configured);
  const isValid = Boolean(apiKeyStatus?.valid);
  const isInvalid = isConfigured && !isValid;

  return (
    <aside className="flex w-full max-w-xs flex-col justify-between rounded-[28px] border border-white/70 bg-white/80 p-6 shadow-panel backdrop-blur md:min-h-[calc(100vh-3rem)]">
      <div className="space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-brand">
            Verity
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-ink">Verification Console</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            AI-powered checks for factual accuracy, compliance exposure, and operational risk.
          </p>
        </div>

        <nav className="space-y-3">
          <div className="rounded-2xl bg-slate-950 px-4 py-3 text-sm font-medium text-white">
            Dashboard
          </div>
          <button
            type="button"
            onClick={onOpenSettings}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-left text-sm font-medium text-slate-700 transition hover:border-brand hover:text-brand"
          >
            Settings
          </button>
        </nav>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Gemini Backend
        </p>
        <p className={`mt-2 text-sm font-medium ${isValid ? "text-brandDark" : "text-warn"}`}>
          {isValid
            ? "API key configured and working"
            : isInvalid
              ? "API key configured but invalid"
              : isConfigured
                ? "API key configured but not validated"
              : "API key not configured"}
        </p>
      </div>
    </aside>
  );
}
