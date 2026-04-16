import DOMPurify from "dompurify";
import { marked } from "marked";
import { ApiKeyStatus, VerificationResult } from "../../model/types";

interface ResultsPanelProps {
  result: VerificationResult | null;
  errorMessage: string;
  apiKeyStatus: ApiKeyStatus | null;
}

function sanitizeMarkdown(markdown: string): string {
  const dirtyHtml = marked.parse(markdown, { async: false }) as string;
  return DOMPurify.sanitize(dirtyHtml, {
    USE_PROFILES: { html: true },
  });
}

export function ResultsPanel({ result, errorMessage, apiKeyStatus }: ResultsPanelProps) {
  const safeHtml = result ? sanitizeMarkdown(result.rawResponse) : "";
  const blockedByApiKey = apiKeyStatus !== null && !apiKeyStatus.valid;

  return (
    <section className="rounded-[28px] border border-white/70 bg-white/85 p-6 shadow-panel backdrop-blur">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">
            Results
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-ink">Verification findings</h2>
        </div>
        {result ? (
          <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
            {result.summary}
          </span>
        ) : null}
      </div>

      {errorMessage ? (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-alert">
          {errorMessage}
        </div>
      ) : null}

      {result ? (
        <article
          className="prose prose-slate mt-6 max-w-none prose-headings:text-ink prose-strong:text-ink"
          dangerouslySetInnerHTML={{ __html: safeHtml }}
        />
      ) : blockedByApiKey ? (
        <div className="mt-6 rounded-[24px] border border-dashed border-red-200 bg-red-50 px-6 py-10 text-sm leading-6 text-red-700">
          Verification is blocked because the backend Gemini key is not valid yet.
          <br />
          Update <code>backend/.env</code> with a Google AI Studio key that starts with
          <code> AIza</code>, restart the backend, then click <strong>Check API Key</strong>.
        </div>
      ) : (
        <div className="mt-6 rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-sm leading-6 text-slate-500">
          Verified output will appear here after you submit content for analysis.
        </div>
      )}
    </section>
  );
}
