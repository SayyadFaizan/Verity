import { VerificationViewModel } from "../viewmodel/useVerificationViewModel";
import { ResultsPanel } from "./components/ResultsPanel";
import { SettingsModal } from "./components/SettingsModal";
import { Sidebar } from "./components/Sidebar";
import { VerificationForm } from "./components/VerificationForm";

interface VerificationDashboardProps {
  viewModel: VerificationViewModel;
}

export function VerificationDashboard({ viewModel }: VerificationDashboardProps) {
  return (
    <>
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 p-6 md:flex-row">
        <Sidebar apiKeyStatus={viewModel.apiKeyStatus} onOpenSettings={viewModel.openSettings} />

        <main className="flex-1 space-y-6">
          <section className="rounded-[28px] border border-white/70 bg-grid bg-white/60 p-6 shadow-panel backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">
              Dashboard
            </p>
            <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-ink">
              Trust-critical review for the documents and statements your team depends on.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
              Submit policy drafts, legal text, claims, or customer-facing content and let Verity
              surface verification signals, compliance concerns, and operational risks in one pass.
            </p>
          </section>

          <VerificationForm
            content={viewModel.verificationText}
            analysisType={viewModel.analysisType}
            isSubmitting={viewModel.isSubmitting}
            canSubmit={viewModel.canSubmit}
            onContentChange={viewModel.setVerificationText}
            onAnalysisTypeChange={viewModel.setAnalysisType}
            onSubmit={viewModel.verifyContent}
          />

          <ResultsPanel
            result={viewModel.result}
            errorMessage={viewModel.errorMessage}
            apiKeyStatus={viewModel.apiKeyStatus}
          />
        </main>
      </div>

      <SettingsModal
        isOpen={viewModel.isSettingsOpen}
        apiKeyStatus={viewModel.apiKeyStatus}
        isCheckingApiKey={viewModel.isCheckingApiKey}
        onRefresh={viewModel.refreshApiKeyStatus}
        onClose={viewModel.closeSettings}
      />
    </>
  );
}
