import React from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { Tag } from "antd";
import type { FAQItem } from "@/features/help-center/types";

interface HelpFaqSectionProps {
  search: string;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  filteredFAQ: FAQItem[];
}

export const HelpFaqSection: React.FC<HelpFaqSectionProps> = ({
  search,
  selectedCategory,
  onSelectCategory,
  filteredFAQ,
}) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-[#E9EDF3] shadow-sm space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-[#84C163]" />
          <h2 className="text-base font-extrabold text-[#1E293B]">
            Pertanyaan Sering Diajukan (FAQ)
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            "All",
            "Kasir & POS",
            "Persediaan & Stok",
            "Laporan & Omset",
            "Akun & Langganan",
          ].map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`px-3 py-1 text-xs font-bold rounded-full transition-[color,background-color,translate,scale] duration-200 active:scale-95 ${
                selectedCategory === cat
                  ? "bg-[#337DBC] text-white shadow-sm"
                  : "bg-slate-100 text-[#64748B] hover:bg-slate-200"
              }`}
            >
              {cat === "All" ? "Semua FAQ" : cat}
            </button>
          ))}
        </div>
      </div>

      {filteredFAQ.length > 0 ? (
        <div className="space-y-3">
          {filteredFAQ.map((faq) => (
            <div
              key={faq.id}
              className="border border-[#E9EDF3] rounded-xl overflow-hidden"
            >
              <details className="group">
                <summary className="flex items-center justify-between p-4 cursor-pointer bg-[#F8FAFC] group-open:bg-white transition-colors duration-200 select-none">
                  <div className="flex items-center gap-3 pr-2">
                    <Tag
                      color="blue"
                      className="rounded-full text-[10px] font-bold shrink-0"
                    >
                      {faq.category}
                    </Tag>
                    <span className="text-xs font-extrabold text-[#1E293B] group-open:text-[#337DBC] transition-colors duration-200">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-[#94A3B8] group-open:rotate-180 transition-transform duration-200 shrink-0" />
                </summary>
                <div className="p-4 text-xs text-[#64748B] leading-relaxed border-t border-[#E9EDF3] bg-white">
                  {faq.answer}
                </div>
              </details>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-[#94A3B8] text-xs">
          Tidak ada FAQ yang cocok dengan kata kunci "{search}". Coba kata kunci
          lain atau hubungi CS via WhatsApp.
        </div>
      )}
    </div>
  );
};
