import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { INITIAL_SHIFT_FORM } from "@/features/karyawan/utils/constants";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import type { CloseShiftPayload, OpenShiftPayload } from "@/features/core/hooks/useShifts";
import type { ShiftLog, ShiftForm } from "@/features/karyawan/types";

interface UseShiftHandoverParams {
  activeShift: ShiftLog | null;
  openShift: (payload: OpenShiftPayload) => Promise<unknown>;
  closeShift: (payload: CloseShiftPayload) => Promise<unknown>;
  setIsShiftHandoverOpen: (open: boolean) => void;
}

interface CloseShiftResult {
  varianceIdr?: number | null;
  differenceIdr?: number | null;
}

export const useShiftHandover = ({
  activeShift,
  openShift,
  closeShift,
  setIsShiftHandoverOpen,
}: UseShiftHandoverParams) => {
  const [shiftForm, setShiftForm] = useState<ShiftForm>(INITIAL_SHIFT_FORM);

  const handleProcessShiftHandover = async (e: FormEvent) => {
    e.preventDefault();

    try {
      if (activeShift) {
        const result = (await closeShift({
          actualPhysicalCashIdr: Math.max(
            0,
            Math.round(Number(shiftForm.physicalCashCount) || 0),
          ),
          ...(shiftForm.notes.trim() ? { notes: shiftForm.notes.trim() } : {}),
        })) as CloseShiftResult | undefined;
        const diff = Number(result?.varianceIdr ?? result?.differenceIdr ?? 0);
        if (diff === 0) {
          toast.success("Shift ditutup dan kas laci seimbang.");
        } else {
          toast.warning(
            `Shift ditutup dengan selisih kas Rp ${diff.toLocaleString("id-ID")}.`,
          );
        }
      } else {
        await openShift({
          startingCashIdr: Math.max(
            0,
            Math.round(Number(shiftForm.startingCash) || 0),
          ),
          shiftName: shiftForm.shiftName,
          ...(shiftForm.cashierStaffId
            ? { cashierStaffId: shiftForm.cashierStaffId }
            : {}),
          ...(shiftForm.notes.trim() ? { notes: shiftForm.notes.trim() } : {}),
        });
        toast.success("Shift kasir berhasil dibuka.");
      }
      setIsShiftHandoverOpen(false);
      setShiftForm(INITIAL_SHIFT_FORM);
    } catch (error) {
      toast.error(
        getApiErrorMessage(
          error,
          activeShift
            ? "Gagal menutup shift kasir."
            : "Gagal membuka shift kasir.",
        ),
      );
    }
  };

  return {
    shiftForm,
    setShiftForm,
    resetShiftForm: () => setShiftForm(INITIAL_SHIFT_FORM),
    handleProcessShiftHandover,
  };
};
