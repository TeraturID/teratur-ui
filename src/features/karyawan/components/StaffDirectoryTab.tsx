import React from "react";
import { Filter, MessageSquare, Search } from "lucide-react";
import { ROLE_FILTERS } from "@/features/karyawan/data/karyawanData";
import { formatRupiah } from "@/features/karyawan/utils/format";
import type { Staff } from "@/features/karyawan/types";

interface StaffDirectoryTabProps {
  filteredStaffs: Staff[];
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  selectedRoleFilter: string;
  setSelectedRoleFilter: (value: string) => void;
  onOpenSlip: (staff: Staff) => void;
}

export const StaffDirectoryTab: React.FC<StaffDirectoryTabProps> = ({
  filteredStaffs,
  searchQuery,
  setSearchQuery,
  selectedRoleFilter,
  setSelectedRoleFilter,
  onOpenSlip,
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
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-[#F6F6F6] text-[#525252] uppercase text-[10px] sm:text-[11px] font-bold border-b border-[#E2E2E2]/70 tracking-wider">
            <tr>
              <th className="p-4">Karyawan</th>
              <th className="p-4">Jabatan & Status</th>
              <th className="p-4">Kontak (WhatsApp/Email)</th>
              <th className="p-4">Penugasan Shift</th>
              <th className="p-4">Gaji Pokok & Tunjangan</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E2E2]">
            {filteredStaffs.map((stf) => (
              <tr
                key={stf.id}
                className="hover:bg-[#F6F6F6]/70 transition-colors duration-200"
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0066FF] to-[#1D7F0E] text-white font-black text-sm flex items-center justify-center shrink-0">
                      {stf.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-[#0A0A0A]">{stf.name}</div>
                      <div className="text-[11px] text-[#525252]">
                        ID: {stf.id} • Gabung {stf.joinedDate}
                      </div>
                    </div>
                  </div>
                </td>

                <td className="p-4">
                  <div className="font-semibold text-[#0A0A0A]">
                    {stf.role}
                  </div>
                  <span className="inline-block mt-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F6F6F6] text-[#525252] border border-[#E2E2E2]">
                    {stf.status}
                  </span>
                </td>

                <td className="p-4">
                  <div className="text-[#0A0A0A] font-medium">{stf.phone}</div>
                  <div className="text-[11px] text-[#525252]">{stf.email}</div>
                </td>

                <td className="p-4">
                  <span className="text-xs font-semibold text-[#0066FF] bg-[#EBF3FF] px-2 py-1 rounded-md">
                    {stf.currentShift}
                  </span>
                </td>

                <td className="p-4">
                  <div className="font-bold text-[#0A0A0A]">
                    {formatRupiah(stf.baseSalary)}
                  </div>
                  <div className="text-[10px] text-[#525252]">
                    Tunjangan: +{formatRupiah(stf.allowance)}
                  </div>
                </td>

                <td className="p-4 text-center">
                  <div className="flex items-center justify-center gap-1.5">
                    <a
                      href={`https://wa.me/62${stf.phone.replace(/^0/, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 bg-[#ECFAE9] hover:bg-[#ECFAE9] text-[#1D7F0E] rounded-lg transition-colors cursor-pointer"
                      title="Chat WhatsApp"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                    </a>
                    <button
                      onClick={() => onOpenSlip(stf)}
                      className="px-2.5 py-1.5 bg-[#F6F6F6] hover:bg-[#0066FF] hover:text-white rounded-lg text-xs font-bold text-[#525252] transition-[color,background-color,scale] duration-200 active:scale-95 cursor-pointer"
                    >
                      Slip Gaji
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);
