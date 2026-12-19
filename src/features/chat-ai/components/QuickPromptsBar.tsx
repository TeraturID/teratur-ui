import React from "react";
import { QUICK_PROMPTS } from "@/features/chat-ai/data/quickPrompts";

interface QuickPromptsBarProps {
  onSelectPrompt: (prompt: string) => void;
}

export const QuickPromptsBar: React.FC<QuickPromptsBarProps> = ({
  onSelectPrompt,
}) => (
  <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1.5 sm:pb-2 pt-0.5 -mx-1 px-1 sm:mx-0 sm:px-0 scrollbar-none snap-x shrink-0">
    {QUICK_PROMPTS.map((item, idx) => (
      <button
        key={idx}
        onClick={() => onSelectPrompt(item.prompt)}
        className={`snap-start flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-1.5 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg sm:rounded-xl text-left transition-[background-color,border-color,translate,scale,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-sm shadow-xs shrink-0 group active:scale-95 cursor-pointer ${
          item.prompt === "__SCAN_RECEIPT__"
            ? "hover:border-[#4F46E5]/40 border-[#C7D2FE]"
            : "hover:border-[#337DBC]/40"
        }`}
      >
        <div
          className={`p-1 rounded-md transition-colors ${
            item.prompt === "__SCAN_RECEIPT__"
              ? "bg-[#EEF2FF] group-hover:bg-[#E0E7FF]"
              : "bg-slate-100 group-hover:bg-blue-50"
          }`}
        >
          {item.icon}
        </div>
        <span
          className={`text-[10px] sm:text-[11px] font-bold whitespace-nowrap ${
            item.prompt === "__SCAN_RECEIPT__"
              ? "text-[#4F46E5] group-hover:text-[#3730A3]"
              : "text-slate-700 group-hover:text-[#337DBC]"
          }`}
        >
          {item.title}
        </span>
      </button>
    ))}
  </div>
);
