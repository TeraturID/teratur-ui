import React, { type Dispatch, type SetStateAction } from "react";
import type { PayrollForm, Staff } from "@/features/karyawan/types";

interface PayrollFormFieldsProps {
  payrollForm: PayrollForm;
  setPayrollForm: Dispatch<SetStateAction<PayrollForm>>;
  staffs: Staff[];
  onStaffChange: (staffId: string) => void;
}

export const PayrollFormFields: React.FC<PayrollFormFieldsProps> = ({
  payrollForm,
  setPayrollForm,
  staffs,
  onStaffChange,
}) => (
  <>
      <div>
        <label className="block font-bold text-[#525252] mb-1">
          Staf *
        </label>
        <select
          required
          value={payrollForm.staffId}
          onChange={(e) => onStaffChange(e.target.value)}
          className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
        >
          <option value="">Pilih staf...</option>
          {staffs.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} ({s.role})
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block font-bold text-[#525252] mb-1">
            Periode Mulai *
          </label>
          <input
            type="date"
            required
            value={payrollForm.periodStart}
            onChange={(e) =>
              setPayrollForm({
                ...payrollForm,
                periodStart: e.target.value,
              })
            }
            className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block font-bold text-[#525252] mb-1">
            Periode Selesai *
          </label>
          <input
            type="date"
            required
            value={payrollForm.periodEnd}
            onChange={(e) =>
              setPayrollForm({ ...payrollForm, periodEnd: e.target.value })
            }
            className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block font-bold text-[#525252] mb-1">
            Gaji Pokok (Rp) *
          </label>
          <input
            type="number"
            min={0}
            required
            value={payrollForm.baseSalaryIdr}
            onChange={(e) =>
              setPayrollForm({
                ...payrollForm,
                baseSalaryIdr: Number(e.target.value),
              })
            }
            className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block font-bold text-[#525252] mb-1">
            Bonus (Rp)
          </label>
          <input
            type="number"
            min={0}
            value={payrollForm.bonusIdr}
            onChange={(e) =>
              setPayrollForm({
                ...payrollForm,
                bonusIdr: Number(e.target.value),
              })
            }
            className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block font-bold text-[#525252] mb-1">
            Potongan (Rp)
          </label>
          <input
            type="number"
            min={0}
            value={payrollForm.deductionsIdr}
            onChange={(e) =>
              setPayrollForm({
                ...payrollForm,
                deductionsIdr: Number(e.target.value),
              })
            }
            className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block font-bold text-[#525252] mb-1">
          Catatan (opsional)
        </label>
        <textarea
          rows={2}
          placeholder="e.g. Termasuk bonus lembur akhir pekan"
          value={payrollForm.notes}
          onChange={(e) =>
            setPayrollForm({ ...payrollForm, notes: e.target.value })
          }
          className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none resize-none"
        />
      </div>
  </>
);
