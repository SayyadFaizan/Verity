import { AnalysisType } from "../../model/types";

interface VerificationFormProps {
  content: string;
  analysisType: AnalysisType;
  isSubmitting: boolean;
  canSubmit: boolean;
  onContentChange: (value: string) => void;
  onAnalysisTypeChange: (value: AnalysisType) => void;
  onSubmit: () => void;
}

const analysisOptions: AnalysisType[] = ["risk", "compliance", "accuracy"];

export function VerificationForm({
  content,
  analysisType,
  isSubmitting,
  canSubmit,
  onContentChange,
  onAnalysisTypeChange,
  onSubmit,
}: VerificationFormProps) {
  return (
    <section className="rounded-[28px] border border-white/70 bg-white/85 p-6 shadow-panel backdrop-blur">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">
            Verification Engine
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-ink">Analyze source content</h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {analysisOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => onAnalysisTypeChange(option)}
              className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition ${
                analysisType === option
                  ? "bg-slate-950 text-white"
                  : "border border-slate-200 text-slate-600 hover:border-brand hover:text-brand"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <textarea
        value={content}
        onChange={(event) => onContentChange(event.target.value)}
        placeholder="Paste policy text, contract language, customer communication, or another document excerpt here..."
        className="mt-6 min-h-72 w-full rounded-[24px] border border-slate-200 bg-slate-50 px-5 py-4 text-sm leading-6 text-slate-800 outline-none transition focus:border-brand"
      />

      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="text-sm text-slate-500">Minimum input length: 20 characters</p>
        <button
          type="button"
          disabled={isSubmitting || !canSubmit}
          onClick={onSubmit}
          className="rounded-2xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brandDark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Verifying..." : canSubmit ? "Verify Content" : "Fix API Key First"}
        </button>
      </div>
    </section>
  );
}
