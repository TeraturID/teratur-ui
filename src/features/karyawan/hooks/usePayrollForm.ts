import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { getCurrentMonthRange } from "@/features/karyawan/utils/payrollHelpers";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import type { CreatePayrollStubPayload } from "@/features/karyawan/hooks/usePayroll";
import type { PayrollForm } from "@/features/karyawan/types";

export const INITIAL_PAYROLL_FORM: PayrollForm = {
  staffId: "",
  ...getCurrentMonthRange(),
  baseSalaryIdr: 0,
  bonusIdr: 0,
  deductionsIdr: 0,
  notes: "",
};

interface UsePayrollFormParams {
  createPayrollStub: (payload: CreatePayrollStubPayload) => Promise<unknown>;
  setIsPayrollModalOpen: (open: boolean) => void;
}

export const usePayrollForm = ({
  createPayrollStub,
  setIsPayrollModalOpen,
}: UsePayrollFormParams) => {
  const [payrollForm, setPayrollForm] =
    useState<PayrollForm>(INITIAL_PAYROLL_FORM);

  const handleCreatePayroll = async (e: FormEvent) => {
    e.preventDefault();
    if (!payrollForm.staffId) {
      toast.error("Pilih staf terlebih dahulu.");
      return;
    }
    if (!payrollForm.periodStart || !payrollForm.periodEnd) {
      toast.error("Periode payroll wajib diisi.");
      return;
    }
    if (payrollForm.periodStart > payrollForm.periodEnd) {
      toast.error("Tanggal mulai periode tidak boleh setelah tanggal selesai.");
      return;
    }

    try {
      await createPayrollStub({
        staffId: payrollForm.staffId,
        periodStart: payrollForm.periodStart,
        periodEnd: payrollForm.periodEnd,
        baseSalaryIdr: Math.max(0, Math.round(Number(payrollForm.baseSalaryIdr) || 0)),
        bonusIdr: Math.max(0, Math.round(Number(payrollForm.bonusIdr) || 0)),
        deductionsIdr: Math.max(
          0,
          Math.round(Number(payrollForm.deductionsIdr) || 0),
        ),
        ...(payrollForm.notes.trim() ? { notes: payrollForm.notes.trim() } : {}),
      });
      toast.success("Data payroll berhasil dicatat.");
      setIsPayrollModalOpen(false);
      setPayrollForm({ ...INITIAL_PAYROLL_FORM, ...getCurrentMonthRange() });
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Gagal mencatat data payroll."));
    }
  };

  return {
    payrollForm,
    setPayrollForm,
    handleCreatePayroll,
  };
};
