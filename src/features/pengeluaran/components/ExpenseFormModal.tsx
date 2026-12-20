import React from "react";
import { Modal } from "antd";
import { ShoppingCart } from "lucide-react";
import { ManualExpenseForm } from "@/features/pengeluaran/components/ManualExpenseForm";
import type { PengeluaranModalState } from "@/features/pengeluaran/hooks/usePengeluaranModal";

interface ExpenseFormModalProps {
  modal: PengeluaranModalState;
}

export const ExpenseFormModal: React.FC<ExpenseFormModalProps> = ({
  modal,
}) => {
  const { isModalOpen } = modal;

  return (
    <Modal
      title={
        <div className="flex items-center justify-between pb-3 border-b border-[#E2E2E2]">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-[#FEE2E2] text-[#DC2626] rounded-lg">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <div>
              <span className="font-black text-[#0A0A0A] text-base">
                {modal.editingId
                  ? "Edit Pengeluaran"
                  : "Catat Pengeluaran Baru"}
              </span>
              <p className="text-[11px] text-[#525252] font-normal">
                Formulir pencatatan kas keluar harian.
              </p>
            </div>
          </div>
        </div>
      }
      open={isModalOpen}
      onCancel={modal.closeModal}
      footer={null}
      destroyOnClose
      width={640}
    >
      <div className="mt-3">
        <ManualExpenseForm
          form={modal.form}
          calcTotal={modal.calcTotal}
          isSaving={modal.isSaving}
          onFinish={modal.handleFinish}
          onValuesChange={modal.handleFormValuesChange}
          onCancel={modal.closeModal}
        />
      </div>
    </Modal>
  );
};
