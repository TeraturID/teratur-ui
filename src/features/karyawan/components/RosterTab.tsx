import React from "react";
import { toast } from "sonner";
import { DAYS_OF_WEEK } from "@/features/karyawan/data/karyawanData";
import type { Staff } from "@/features/karyawan/types";

interface RosterTabProps {
  staffs: Staff[];
}

export const RosterTab: React.FC<RosterTabProps> = ({ staffs }) => (
  <div className="space-y-4">
    <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex flex-col sm:flex-row justify-between sm:items-center gap-3">
      <div>
        <h3 className="text-base font-bold text-[#0A0A0A]">
          Jadwal Kerja Tim (Weekly Shift Roster)
        </h3>
        <p className="text-xs text-[#525252]">
          Penugasan shift harian untuk menjaga kelancaran operasional kasir,
          barista, dan dapur.
        </p>
      </div>
      <button
        onClick={() =>
          toast.success(
            "Fitur pengaturan jadwal mingguan otomatis disimpan!",
          )
        }
        className="px-3.5 py-2 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer shrink-0"
      >
        + Simpan Perubahan Jadwal
      </button>
    </div>

    <div className="bg-white rounded-2xl border border-[#E2E2E2]/80 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-center text-xs">
          <thead className="bg-[#F6F6F6] text-[#525252] uppercase text-[10px] font-bold border-b border-[#E2E2E2]">
            <tr>
              <th className="p-3 text-left">Nama Staf</th>
              <th className="p-3 text-left">Role</th>
              {DAYS_OF_WEEK.map((day) => (
                <th key={day} className="p-3 min-w-[90px]">
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E2E2]">
            {staffs.map((stf, idx) => (
              <tr key={stf.id} className="hover:bg-[#F6F6F6]/70">
                <td className="p-3 text-left font-bold text-[#0A0A0A] whitespace-nowrap">
                  {stf.name}
                </td>
                <td className="p-3 text-left text-[#525252] whitespace-nowrap">
                  {stf.role}
                </td>
                {DAYS_OF_WEEK.map((_, dayIdx) => {
                  const isOff = (idx + dayIdx) % 6 === 0;
                  const isMalam = (idx + dayIdx) % 2 === 1;
                  return (
                    <td key={dayIdx} className="p-2">
                      <span
                        className={`inline-block w-full py-1.5 px-1 rounded-lg text-[10px] font-bold ${
                          isOff
                            ? "bg-[#F6F6F6] text-[#525252]"
                            : isMalam
                              ? "bg-[#EBF3FF] text-[#0052CC] border border-[#0066FF]/20"
                              : "bg-[#EBF3FF] text-[#0066FF] border border-[#0066FF]/20"
                        }`}
                      >
                        {isOff ? "Libur (Off)" : isMalam ? "Malam" : "Pagi"}
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);
