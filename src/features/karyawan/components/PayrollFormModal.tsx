import React, { type Dispatch, type FormEvent, type SetStateAction } from "react";
import { DollarSign, X } from "lucide-react";
import { PayrollFormFields } from "@/features/karyawan/components/PayrollFormFields";
import type { PayrollForm, Staff } from "@/features/karyawan/types";

interface PayrollFormModalProps {
  open: boolean;
  payrollForm: PayrollForm;
  setPayrollForm: Dispatch<SetStateAction<PayrollForm>>;
  staffs: Staff[];
  isSubmitting: boolean;
  onSubmit: (e: FormEvent) => void;
  onClose: () => void;
}

export const PayrollFormModal: React.FC<PayrollFormModalProps> = ({
  open,
  payrollForm,
  setPayrollForm,
  staffs,
  isSubmitting,
  onSubmit,
  onClose,
}) => {
  if (!open) return null;

  const handleStaffChange = (staffId: string) => {
    const staff = staffs.find((s) => s.id === staffId);
    setPayrollForm({
      ...payrollForm,
      staffId,
      baseSalaryIdr: staff ? staff.baseSalary : payrollForm.baseSalaryIdr,
    });
  };

  return (
    <div className="motion-modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-[#E2E2E2] motion-modal-panel">
        <div className="p-5 border-b border-[#E2E2E2] flex items-center justify-between bg-[#F6F6F6]/50">
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-[#0066FF]" />
            <h3 className="font-bold text-[#0A0A0A] text-base">
              Catat Payroll Staf
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#525252] hover:bg-[#E2E2E2] hover:text-[#525252] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-5 space-y-4 text-xs sm:text-sm">
          <PayrollFormFields
            payrollForm={payrollForm}
            setPayrollForm={setPayrollForm}
            staffs={staffs}
            onStaffChange={handleStaffChange}
          />

          <div className="pt-3 border-t border-[#E2E2E2] flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-[#525252] hover:bg-[#F6F6F6] cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0066FF] hover:bg-[#0052CC] text-white shadow-xs cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Menyimpan..." : "Simpan Payroll"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
