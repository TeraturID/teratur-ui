import React from "react";
import { Plus, RotateCcw, Sparkles } from "lucide-react";
import { IloveTeraturLogo } from "@/shared/assets";

interface ChatHeaderProps {
  onNewChat: () => void;
  onResetCurrentChat: () => void;
  isResetting: boolean;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  onNewChat,
  onResetCurrentChat,
  isResetting,
}) => (
  <div className="flex items-center justify-between p-2.5 sm:p-3.5 md:p-4 bg-white rounded-xl sm:rounded-2xl border border-[#E2E2E2]/80 shadow-xs mb-1.5 sm:mb-2 shrink-0">
    <div className="flex items-center gap-2 sm:gap-3 min-w-0">
      <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0">
        <img
          src={IloveTeraturLogo}
          alt="Logo TERATUR"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          <h1 className="text-xs sm:text-sm md:text-base font-extrabold text-[#0A0A0A] truncate">
            Asisten Keuangan AI TERATUR
          </h1>
          <span className="bg-[#EBF3FF] text-[#0066FF] text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-[#EBF3FF] flex items-center gap-1 shrink-0">
            <Sparkles className="w-2.5 h-2.5" /> AI Chat
          </span>
        </div>
        <p className="text-[10px] sm:text-xs text-[#525252] truncate hidden xs:block">
          Analisis stok, omset, dan HPP berbasis data outlet Anda
        </p>
      </div>
    </div>

    <div className="flex items-center gap-1 sm:gap-2 shrink-0">
      <button
        onClick={onNewChat}
        className="p-1.5 xs:px-2.5 sm:px-3 sm:py-1.5 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white font-bold text-xs flex items-center gap-1 transition-all shadow-xs cursor-pointer active:scale-95"
        title="Percakapan Baru"
      >
        <Plus className="w-4 h-4" />
        <span className="hidden xs:inline">Chat Baru</span>
      </button>

      <button
        onClick={onResetCurrentChat}
        disabled={isResetting}
        className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-[#525252] hover:text-[#525252] hover:bg-[#F6F6F6] border border-[#E2E2E2] text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        title="Reset Percakapan (Hapus Riwayat di Server)"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">
          {isResetting ? "Mereset..." : "Reset"}
        </span>
      </button>
    </div>
  </div>
);
