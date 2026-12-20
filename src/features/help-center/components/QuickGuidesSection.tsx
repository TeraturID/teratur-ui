import React from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, FileText } from "lucide-react";
import { GUIDES } from "@/features/help-center/data/quickGuides";

export const QuickGuidesSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white p-6 rounded-2xl border border-[#E2E2E2] shadow-sm space-y-4">
      <div className="flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-[#0066FF]" />
        <h2 className="text-base font-extrabold text-[#0A0A0A]">
          Panduan Memulai Cepat
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {GUIDES.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => navigate(g.route)}
            className="text-left p-4 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] hover:bg-white hover:shadow-sm hover:border-[#0066FF]/30 hover:-translate-y-0.5 transition-[translate,background-color,border-color,box-shadow] duration-200 ease-out space-y-2 cursor-pointer group"
          >
            <div className="flex items-center justify-between">
              <div className={`p-2 rounded-xl text-xs font-bold ${g.iconColor}`}>
                <FileText className="w-4 h-4" />
              </div>
              <span className="text-[10px] text-[#525252] font-medium">
                {g.duration}
              </span>
            </div>
            <h4 className="text-xs font-extrabold text-[#0A0A0A] group-hover:text-[#0066FF] transition-colors duration-200">
              {g.title}
            </h4>
            <p className="text-[11px] text-[#525252] leading-relaxed">
              {g.description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};
