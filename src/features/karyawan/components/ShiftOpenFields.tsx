import React, { type Dispatch, type SetStateAction } from "react";
import type { ShiftForm, Staff } from "@/features/karyawan/types";

interface ShiftOpenFieldsProps {
  shiftForm: ShiftForm;
  setShiftForm: Dispatch<SetStateAction<ShiftForm>>;
  staffs: Staff[];
}

export const ShiftOpenFields: React.FC<ShiftOpenFieldsProps> = ({
  shiftForm,
  setShiftForm,
  staffs,
}) => (
  <>
    <div className="grid grid-cols-2 gap-3">
      <div>
        <label className="block font-bold text-[#525252] mb-1">
          Shift *
        </label>
        <select
          value={shiftForm.shiftName}
          onChange={(e) =>
            setShiftForm({
              ...shiftForm,
              shiftName: e.target.value as "morning" | "evening",
            })
          }
          className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
        >
          <option value="morning">Shift Pagi</option>
          <option value="evening">Shift Malam</option>
        </select>
      </div>
      <div>
        <label className="block font-bold text-[#525252] mb-1">
          Modal Kas Awal (Rp) *
        </label>
        <input
          type="number"
          min={0}
          required
          value={shiftForm.startingCash}
          onChange={(e) =>
            setShiftForm({
              ...shiftForm,
              startingCash: Number(e.target.value),
            })
          }
          className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
        />
      </div>
    </div>

    <div>
      <label className="block font-bold text-[#525252] mb-1">
        Kasir yang Bertugas
      </label>
      <select
        value={shiftForm.cashierStaffId}
        onChange={(e) =>
          setShiftForm({
            ...shiftForm,
            cashierStaffId: e.target.value,
          })
        }
        className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
      >
        <option value="">Gunakan staf akun saya</option>
        {staffs.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name} ({s.role})
          </option>
        ))}
      </select>
    </div>
  </>
);
