import React from "react";
import { IloveTeraturLogo } from "@/shared/assets";

export const ChatTypingIndicator: React.FC = () => (
  <div className="flex items-center gap-2">
    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0">
      <img
        src={IloveTeraturLogo}
        alt="AI"
        className="w-full h-full object-contain"
      />
    </div>
    <div className="p-2 sm:p-2.5 bg-[#F6F6F6] rounded-xl rounded-tl-xs border border-[#E2E2E2]/70 flex items-center gap-1.5">
      <span className="w-1.5 h-1.5 rounded-full bg-[#48C92B] animate-ping" />
      <span className="text-[11px] text-[#525252] font-medium">
        Menganalisis data toko...
      </span>
    </div>
  </div>
);
