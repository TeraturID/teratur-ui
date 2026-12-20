import React from "react";
import { MessageSquare, Pencil, Trash2 } from "lucide-react";
import { formatRupiah } from "@/features/karyawan/utils/format";
import type { Staff } from "@/features/karyawan/types";

interface StaffTableRowProps {
  stf: Staff;
  onOpenSlip: (staff: Staff) => void;
  onEditStaff: (staff: Staff) => void;
  onDeleteStaff: (staff: Staff) => void;
}

const getWaLink = (phone: string) => {
  if (!phone || phone === "-") return null;
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 8) return null;
  const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  return `https://wa.me/${normalized}`;
};

export const StaffTableRow: React.FC<StaffTableRowProps> = ({
  stf,
  onOpenSlip,
  onEditStaff,
  onDeleteStaff,
}) => {
  const waLink = getWaLink(stf.phone);
  return (
    <tr className="hover:bg-[#F6F6F6]/70 transition-colors duration-200">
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
        <div className="font-semibold text-[#0A0A0A]">{stf.role}</div>
        <span className="inline-block mt-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F6F6F6] text-[#525252] border border-[#E2E2E2]">
          {stf.status}
          {stf.isActive ? "" : " • Nonaktif"}
        </span>
      </td>

      <td className="p-4">
        <div className="text-[#0A0A0A] font-medium">{stf.phone}</div>
        <div className="text-[11px] text-[#525252]">{stf.email}</div>
      </td>

      <td className="p-4">
        <span className="text-xs font-semibold text-[#0066FF] bg-[#EBF3FF] px-2 py-1 rounded-md">
          {stf.outletName}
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
          {waLink ? (
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 bg-[#ECFAE9] hover:bg-[#ECFAE9] text-[#1D7F0E] rounded-lg transition-colors cursor-pointer"
              title="Chat WhatsApp"
            >
              <MessageSquare className="w-3.5 h-3.5" />
            </a>
          ) : null}
          <button
            onClick={() => onEditStaff(stf)}
            className="p-1.5 bg-[#EBF3FF] hover:bg-[#0066FF] hover:text-white text-[#0066FF] rounded-lg transition-colors cursor-pointer"
            title="Edit Karyawan"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDeleteStaff(stf)}
            className="p-1.5 bg-rose-50 hover:bg-rose-500 hover:text-white text-rose-600 rounded-lg transition-colors cursor-pointer"
            title="Hapus Karyawan"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onOpenSlip(stf)}
            className="px-2.5 py-1.5 bg-[#F6F6F6] hover:bg-[#0066FF] hover:text-white rounded-lg text-xs font-bold text-[#525252] transition-[color,background-color,scale] duration-200 active:scale-95 cursor-pointer"
          >
            Slip Gaji
          </button>
        </div>
      </td>
    </tr>
  );
};
