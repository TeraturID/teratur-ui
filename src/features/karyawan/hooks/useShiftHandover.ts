import { useState, type Dispatch, type FormEvent, type SetStateAction } from "react";
import { toast } from "sonner";
import { INITIAL_HANDOVER_FORM } from "@/features/karyawan/data/karyawanData";
import { formatRupiah } from "@/features/karyawan/utils/format";
import type { HandoverForm, ShiftLog } from "@/features/karyawan/types";

interface UseShiftHandoverParams {
  localShiftLogs: ShiftLog[];
  setLocalShiftLogs: Dispatch<SetStateAction<ShiftLog[]>>;
  setIsShiftHandoverOpen: (open: boolean) => void;
}

export const useShiftHandover = ({
  localShiftLogs,
  setLocalShiftLogs,
  setIsShiftHandoverOpen,
}: UseShiftHandoverParams) => {
  const [handoverForm, setHandoverForm] =
    useState<HandoverForm>(INITIAL_HANDOVER_FORM);

  const handleProcessShiftHandover = (e: FormEvent) => {
    e.preventDefault();
    const systemExpectedCash = 500000 + 1480000; // 1.980.000
    const diff = Number(handoverForm.physicalCashCount) - systemExpectedCash;

    const newLog: ShiftLog = {
      id: `SHF-${Date.now()}`,
      date: "Hari ini (Selesai)",
      shiftName: handoverForm.shiftName,
      cashierName: handoverForm.cashierName,
      startingCash: handoverForm.startingCash,
      cashSales: 1480000,
      qrisSales: 3250000,
      actualPhysicalCash: Number(handoverForm.physicalCashCount),
      difference: diff,
      notes: handoverForm.notes || "Serah terima shift kasir berhasil.",
      status: diff === 0 ? "Selesai & Seimbang" : "Selisih Kas",
    };

    setLocalShiftLogs([newLog, ...localShiftLogs]);
    setIsShiftHandoverOpen(false);
    if (diff === 0) {
      toast.success(
        "Serah terima shift selesai! Saldo uang fisik laci kasir SEIMBANG (Selisih Rp 0).",
      );
    } else {
      toast.warning(
        `Shift ditutup dengan selisih kas: ${formatRupiah(diff)}`,
      );
    }
  };

  return { handoverForm, setHandoverForm, handleProcessShiftHandover };
};
