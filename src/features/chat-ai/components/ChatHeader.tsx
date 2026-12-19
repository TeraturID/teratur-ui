import React from "react";
import {
  History,
  PanelLeftClose,
  Plus,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { IloveTeraturLogo } from "@/shared/assets";

interface ChatHeaderProps {
  sessionsCount: number;
  showHistorySidebar: boolean;
  onToggleHistory: () => void;
  onNewChat: () => void;
  onResetCurrentChat: () => void;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  sessionsCount,
  showHistorySidebar,
  onToggleHistory,
  onNewChat,
  onResetCurrentChat,
}) => (
  <div className="flex items-center justify-between p-2.5 sm:p-3.5 md:p-4 bg-white rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-xs mb-1.5 sm:mb-2 shrink-0">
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
          <h1 className="text-xs sm:text-sm md:text-base font-extrabold text-slate-900 truncate">
            Asisten Keuangan AI TERATUR
          </h1>
          <span className="bg-emerald-50 text-emerald-700 text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />{" "}
            Online
          </span>
          <span className="hidden xs:inline-flex items-center gap-1 bg-[#EEF2FF] text-[#4F46E5] text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-[#C7D2FE] shrink-0">
            <Sparkles className="w-2.5 h-2.5" /> OCR Struk Ready
          </span>
        </div>
        <p className="text-[10px] sm:text-xs text-slate-400 truncate hidden xs:block">
          Analisis real-time stok, omset, HPP & catat pengeluaran via foto
          struk
        </p>
      </div>
    </div>

    {/* Action Controls */}
    <div className="flex items-center gap-1 sm:gap-2 shrink-0">
      {/* History Toggle Button */}
      <button
        onClick={onToggleHistory}
        className={`p-1.5 xs:px-2.5 sm:px-3 sm:py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
          showHistorySidebar
            ? "bg-[#EEF2FF] border-[#C7D2FE] text-[#4F46E5]"
            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
        }`}
        title="Riwayat Chat"
      >
        {showHistorySidebar ? (
          <PanelLeftClose className="w-4 h-4" />
        ) : (
          <History className="w-4 h-4 text-[#337DBC]" />
        )}
        <span className="hidden xs:inline">Riwayat</span>
        <span className="bg-slate-100 text-slate-700 px-1.5 py-0.2 rounded-full text-[10px] font-bold border border-slate-200">
          {sessionsCount}
        </span>
      </button>

      {/* New Chat Button */}
      <button
        onClick={onNewChat}
        className="p-1.5 xs:px-2.5 sm:px-3 sm:py-1.5 rounded-lg bg-[#337DBC] hover:bg-[#28669b] text-white font-bold text-xs flex items-center gap-1 transition-all shadow-xs cursor-pointer active:scale-95"
        title="Percakapan Baru"
      >
        <Plus className="w-4 h-4" />
        <span className="hidden xs:inline">Chat Baru</span>
      </button>

      {/* Reset Current Session Button */}
      <button
        onClick={onResetCurrentChat}
        className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 border border-slate-200 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
        title="Reset Percakapan Ini"
      >
        <RotateCcw className="w-3.5 h-3.5" />
      </button>
    </div>
  </div>
);
