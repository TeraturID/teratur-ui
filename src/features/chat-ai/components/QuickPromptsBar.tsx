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
        className="snap-start flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-1.5 bg-white hover:bg-[#F6F6F6] border border-[#E2E2E2] hover:border-[#0066FF]/40 rounded-lg sm:rounded-xl text-left transition-[background-color,border-color,translate,scale,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-sm shadow-xs shrink-0 group active:scale-95 cursor-pointer"
      >
        <div className="p-1 rounded-md bg-[#F6F6F6] group-hover:bg-[#EBF3FF] transition-colors">
          {item.icon}
        </div>
        <span className="text-[10px] sm:text-[11px] font-bold whitespace-nowrap text-[#525252] group-hover:text-[#0066FF]">
          {item.title}
        </span>
      </button>
    ))}
  </div>
);
