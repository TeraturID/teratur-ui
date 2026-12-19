import React from "react";
import { AiScanScanningStep } from "@/features/pengeluaran/components/AiScanScanningStep";
import { AiScanSelectStep } from "@/features/pengeluaran/components/AiScanSelectStep";
import { AiVerifyStep } from "@/features/pengeluaran/components/AiVerifyStep";
import type { PengeluaranModalState } from "@/features/pengeluaran/hooks/usePengeluaranModal";

interface AiScanTabProps {
  modal: PengeluaranModalState;
}

export const AiScanTab: React.FC<AiScanTabProps> = ({ modal }) => {
  return (
    <div className="space-y-4">
      {modal.scanStep === "select" && (
        <AiScanSelectStep
          onTrigger={modal.triggerAiExtraction}
          onFileUpload={modal.handleFileUpload}
        />
      )}
      {modal.scanStep === "scanning" && <AiScanScanningStep />}
      {modal.scanStep === "verify" && <AiVerifyStep modal={modal} />}
    </div>
  );
};
