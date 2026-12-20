import React from "react";
import { Award, Calendar, Clock, DollarSign, Users } from "lucide-react";
import type { KaryawanTab } from "@/features/karyawan/types";

interface TabsNavProps {
  activeTab: KaryawanTab;
  onChange: (tab: KaryawanTab) => void;
}

const TABS: { id: KaryawanTab; label: string; icon: React.ReactNode }[] = [
  { id: "directory", label: "Daftar Staf", icon: <Users className="w-4 h-4" /> },
  {
    id: "shift",
    label: "Shift & Kasir Handover",
    icon: <Clock className="w-4 h-4" />,
  },
  {
    id: "roster",
    label: "Jadwal Kerja (Roster)",
    icon: <Calendar className="w-4 h-4" />,
  },
  {
    id: "performance",
    label: "Performa & KPI",
    icon: <Award className="w-4 h-4" />,
  },
  {
    id: "payroll",
    label: "Payroll & Insentif",
    icon: <DollarSign className="w-4 h-4" />,
  },
];

export const TabsNav: React.FC<TabsNavProps> = ({ activeTab, onChange }) => (
  <div className="flex items-center gap-1.5 sm:gap-2 border-b border-[#E2E2E2] pb-2 overflow-x-auto scrollbar-none">
    {TABS.map((tab) => (
      <button
        key={tab.id}
        onClick={() => onChange(tab.id)}
        className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-[color,background-color,box-shadow,translate,scale] duration-200 ease-out flex items-center gap-2 whitespace-nowrap cursor-pointer active:scale-95 ${
          activeTab === tab.id
            ? "bg-[#0066FF] text-white shadow-xs shadow-[#0066FF]/30"
            : "bg-white text-[#525252] hover:bg-[#F6F6F6] border border-[#E2E2E2]/60"
        }`}
      >
        {tab.icon}
        {tab.label}
      </button>
    ))}
  </div>
);
