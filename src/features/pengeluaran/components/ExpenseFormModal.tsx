import React from "react";
import { Modal } from "antd";
import { FileText, ShoppingCart, Sparkles } from "lucide-react";
import { ManualExpenseForm } from "@/features/pengeluaran/components/ManualExpenseForm";
import { AiScanTab } from "@/features/pengeluaran/components/AiScanTab";
import type { PengeluaranModalState } from "@/features/pengeluaran/hooks/usePengeluaranModal";

interface ExpenseFormModalProps {
  modal: PengeluaranModalState;
}

export const ExpenseFormModal: React.FC<ExpenseFormModalProps> = ({
  modal,
}) => {
  const { activeTab, scanStep, isModalOpen } = modal;

  return (
    <Modal
      title={
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            {activeTab === "ai_scan" ? (
              <div className="p-1.5 bg-[#EEF2FF] text-[#4F46E5] rounded-lg">
                <Sparkles className="w-5 h-5" />
              </div>
            ) : (
              <div className="p-1.5 bg-[#FEE2E2] text-[#DC2626] rounded-lg">
                <ShoppingCart className="w-5 h-5" />
              </div>
            )}
            <div>
              <span className="font-black text-[#1E293B] text-base">
                {activeTab === "ai_scan"
                  ? "Scan Struk AI — Human-in-the-Loop"
                  : "Catat Pengeluaran Baru (Manual)"}
              </span>
              <p className="text-[11px] text-[#64748B] font-normal">
                {activeTab === "ai_scan"
                  ? "Foto struk diunggah → AI ekstrak data sementara → Verifikasi kasir sebelum disimpan."
                  : "Formulir manual pencatatan kas keluar harian."}
              </p>
            </div>
          </div>
        </div>
      }
      open={isModalOpen}
      onCancel={modal.closeModal}
      footer={null}
      destroyOnClose
      width={activeTab === "ai_scan" && scanStep === "verify" ? 880 : 640}
    >
      <div className="flex bg-[#F1F5F9] p-1 rounded-xl mt-3 mb-4">
        <button
          type="button"
          onClick={() => modal.setActiveTab("manual")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg transition ${
            activeTab === "manual"
              ? "bg-white text-[#DC2626] shadow-sm"
              : "text-[#64748B] hover:text-[#1E293B]"
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          Input Manual
        </button>
        <button
          type="button"
          onClick={() => modal.setActiveTab("ai_scan")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg transition ${
            activeTab === "ai_scan"
              ? "bg-[#4F46E5] text-white shadow-sm"
              : "text-[#64748B] hover:text-[#4F46E5]"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          ✨ Scan Struk AI (Auto-Fill)
        </button>
      </div>

      {activeTab === "manual" && (
        <ManualExpenseForm
          form={modal.form}
          calcTotal={modal.calcTotal}
          onFinish={modal.handleFinish}
          onValuesChange={modal.handleFormValuesChange}
          onCancel={() => modal.setIsModalOpen(false)}
        />
      )}

      {activeTab === "ai_scan" && <AiScanTab modal={modal} />}
    </Modal>
  );
};
