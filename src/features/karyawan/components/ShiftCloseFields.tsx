import React, { type Dispatch, type SetStateAction } from "react";
import type { ShiftForm } from "@/features/karyawan/types";

interface ShiftCloseFieldsProps {
  shiftForm: ShiftForm;
  setShiftForm: Dispatch<SetStateAction<ShiftForm>>;
}

export const ShiftCloseFields: React.FC<ShiftCloseFieldsProps> = ({
  shiftForm,
  setShiftForm,
}) => (
  <>
    <div>
      <label className="block font-bold text-[#525252] mb-1">
        Hitungan Uang Fisik Aktual di Laci (Rp) *
      </label>
      <input
        type="number"
        min={0}
        required
        value={shiftForm.physicalCashCount}
        onChange={(e) =>
          setShiftForm({
            ...shiftForm,
            physicalCashCount: Number(e.target.value),
          })
        }
        className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] font-black text-[#0A0A0A] focus:bg-white focus:border-[#0066FF] focus:outline-none"
      />
      <span className="text-[11px] text-[#525252] mt-1 block">
        Hitung seluruh uang lembaran & koin di laci kasir sebelum
        serah terima ke shift berikutnya.
      </span>
    </div>
  </>
);
