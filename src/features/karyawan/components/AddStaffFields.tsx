import React, { type Dispatch, type SetStateAction } from "react";
import type {
  NewStaffForm,
  StaffRole,
  StaffStatus,
} from "@/features/karyawan/types";

interface AddStaffFieldsProps {
  newStaff: NewStaffForm;
  setNewStaff: Dispatch<SetStateAction<NewStaffForm>>;
}

export const AddStaffFields: React.FC<AddStaffFieldsProps> = ({
  newStaff,
  setNewStaff,
}) => (
  <>
    <div>
      <label className="block font-bold text-[#525252] mb-1">
        Nama Lengkap Karyawan *
      </label>
      <input
        type="text"
        required
        placeholder="e.g. Fajar Hidayat"
        value={newStaff.name}
        onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
        className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
      />
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div>
        <label className="block font-bold text-[#525252] mb-1">
          Posisi / Jabatan *
        </label>
        <select
          value={newStaff.role}
          onChange={(e) =>
            setNewStaff({
              ...newStaff,
              role: e.target.value as StaffRole,
            })
          }
          className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
        >
          <option value="Barista">Barista</option>
          <option value="Head Barista">Head Barista</option>
          <option value="Kasir">Kasir</option>
          <option value="Kitchen / Cook">Kitchen / Cook</option>
          <option value="Store Manager">Store Manager</option>
          <option value="Helper / Server">Helper / Server</option>
        </select>
      </div>

      <div>
        <label className="block font-bold text-[#525252] mb-1">
          Status Kepegawaian
        </label>
        <select
          value={newStaff.status}
          onChange={(e) =>
            setNewStaff({
              ...newStaff,
              status: e.target.value as StaffStatus,
            })
          }
          className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
        >
          <option value="Full-Time">Full-Time</option>
          <option value="Part-Time">Part-Time</option>
          <option value="Kontrak">Kontrak</option>
        </select>
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div>
        <label className="block font-bold text-[#525252] mb-1">
          Nomor WhatsApp *
        </label>
        <input
          type="tel"
          required
          placeholder="e.g. 081234567890"
          value={newStaff.phone}
          onChange={(e) => setNewStaff({ ...newStaff, phone: e.target.value })}
          className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
        />
      </div>

      <div>
        <label className="block font-bold text-[#525252] mb-1">Email</label>
        <input
          type="email"
          placeholder="e.g. fajar@gmail.com"
          value={newStaff.email}
          onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })}
          className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
        />
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div>
        <label className="block font-bold text-[#525252] mb-1">
          Gaji Pokok (Rp)
        </label>
        <input
          type="number"
          value={newStaff.baseSalary}
          onChange={(e) =>
            setNewStaff({
              ...newStaff,
              baseSalary: Number(e.target.value),
            })
          }
          className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
        />
      </div>

      <div>
        <label className="block font-bold text-[#525252] mb-1">
          Tunjangan (Rp)
        </label>
        <input
          type="number"
          value={newStaff.allowance}
          onChange={(e) =>
            setNewStaff({
              ...newStaff,
              allowance: Number(e.target.value),
            })
          }
          className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
        />
      </div>
    </div>
  </>
);
