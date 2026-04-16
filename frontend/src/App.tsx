import { useEffect } from "react";
import { VerificationDashboard } from "./view/VerificationDashboard";
import { useVerificationViewModel } from "./viewmodel/useVerificationViewModel";

export default function App() {
  const viewModel = useVerificationViewModel();

  useEffect(() => {
    void viewModel.refreshApiKeyStatus();
  }, []);

  return <VerificationDashboard viewModel={viewModel} />;
}
