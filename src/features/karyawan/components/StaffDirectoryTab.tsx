import React from "react";
import { Filter, Search } from "lucide-react";
import { ROLE_FILTERS } from "@/features/karyawan/utils/constants";
import { StaffTableRow } from "@/features/karyawan/components/StaffTableRow";
import type { Staff } from "@/features/karyawan/types";

interface StaffDirectoryTabProps {
  filteredStaffs: Staff[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  selectedRoleFilter: string;
  setSelectedRoleFilter: (value: string) => void;
  onOpenSlip: (staff: Staff) => void;
  onEditStaff: (staff: Staff) => void;
  onDeleteStaff: (staff: Staff) => void;
}

export const StaffDirectoryTab: React.FC<StaffDirectoryTabProps> = ({
  filteredStaffs,
  isLoading,
  isError,
  onRetry,
  searchQuery,
  setSearchQuery,
  selectedRoleFilter,
  setSelectedRoleFilter,
  onOpenSlip,
  onEditStaff,
  onDeleteStaff,
}) => (
  <div className="space-y-4">
    <div className="bg-white p-4 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
      <div className="relative flex-1">
        <Search className="w-4 h-4 text-[#525252] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Cari nama karyawan, jabatan, atau no WhatsApp..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-[#F6F6F6] border border-[#E2E2E2] rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#0066FF] focus:bg-white transition-[border-color,background-color,box-shadow] duration-200"
        />
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
        <Filter className="w-3.5 h-3.5 text-[#525252] shrink-0 mr-1" />
        {ROLE_FILTERS.map((role) => (
          <button
            key={role}
            onClick={() => setSelectedRoleFilter(role)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-[color,background-color,box-shadow,scale] duration-200 active:scale-95 cursor-pointer ${
              selectedRoleFilter === role
                ? "bg-[#0066FF] text-white shadow-xs"
                : "bg-[#F6F6F6] text-[#525252] hover:bg-[#E2E2E2]"
            }`}
          >
            {role === "all" ? "Semua Jabatan" : role}
          </button>
        ))}
      </div>
    </div>

    <div className="bg-white rounded-2xl border border-[#E2E2E2]/80 shadow-xs overflow-hidden">
      {isError ? (
        <div className="p-6 text-center space-y-2">
          <p className="text-sm font-semibold text-rose-700">
            Gagal memuat data karyawan.
          </p>
          <button
            onClick={onRetry}
            className="px-3 py-1.5 rounded-lg bg-[#0066FF] text-white text-xs font-bold cursor-pointer"
          >
            Coba Lagi
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#F6F6F6] text-[#525252] uppercase text-[10px] sm:text-[11px] font-bold border-b border-[#E2E2E2]/70 tracking-wider">
              <tr>
                <th className="p-4">Karyawan</th>
                <th className="p-4">Jabatan & Status</th>
                <th className="p-4">Kontak (WhatsApp/Email)</th>
                <th className="p-4">Outlet</th>
                <th className="p-4">Gaji Pokok & Tunjangan</th>
                <th className="p-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E2E2]">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-[#525252]">
                    Memuat data karyawan...
                  </td>
                </tr>
              ) : filteredStaffs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-[#525252]">
                    Belum ada data karyawan yang cocok.
                  </td>
                </tr>
              ) : (
                filteredStaffs.map((stf) => (
                  <StaffTableRow
                    key={stf.id}
                    stf={stf}
                    onOpenSlip={onOpenSlip}
                    onEditStaff={onEditStaff}
                    onDeleteStaff={onDeleteStaff}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  </div>
);
