import React, { type RefObject } from "react";
import { Send, BarChart2, ShoppingCart, Database } from "lucide-react";

interface ChatInputBarProps {
  inputValue: string;
  onInputChange: (value: string) => void;
  onSend: (textToSend?: string) => void;
  isTyping: boolean;
  textareaRef: RefObject<HTMLTextAreaElement | null>;
}

export const ChatInputBar: React.FC<ChatInputBarProps> = ({
  inputValue,
  onInputChange,
  onSend,
  isTyping,
  textareaRef,
}) => {
  const canSend = inputValue.trim().length > 0 && !isTyping;

  return (
    <div className="bg-white rounded-xl sm:rounded-2xl border border-[#E2E2E2]/80 shadow-xs shrink-0 overflow-hidden">
      <div className="flex items-center gap-1 sm:gap-2 p-1.5 sm:p-2.5">
        <textarea
          ref={textareaRef}
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              onSend();
            }
          }}
          rows={1}
          placeholder="Tanya stok, omset, atau HPP toko Anda..."
          className="flex-1 px-2 py-1.5 text-xs sm:text-sm bg-transparent border-0 focus:outline-none focus:ring-0 resize-none text-[#0A0A0A] placeholder:text-[#525252] min-h-[36px] max-h-24 leading-normal"
        />

        <button
          onClick={() => onSend()}
          disabled={!canSend}
          className={`h-8 w-8 sm:h-auto sm:w-auto p-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shrink-0 cursor-pointer ${
            canSend
              ? "bg-[#0066FF] hover:bg-[#0052CC] text-white shadow-xs active:scale-95"
              : "bg-[#F6F6F6] text-[#525252] cursor-not-allowed"
          }`}
          title="Kirim Pesan"
        >
          <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          <span className="hidden sm:inline">Kirim</span>
        </button>
      </div>

      <div className="hidden sm:flex px-3 pb-2 items-center gap-3 flex-wrap border-t border-[#E2E2E2]/60 pt-1.5">
        <div className="flex items-center gap-1 text-[10px] text-[#525252]">
          <ShoppingCart className="w-3 h-3" />
          <span>Tanya analisis keuangan bisnis</span>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-[#525252]">
          <BarChart2 className="w-3 h-3" />
          <span>Data mengikuti outlet aktif</span>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-[#525252]">
          <Database className="w-3 h-3" />
          <span>Riwayat tersimpan di server</span>
        </div>
      </div>
    </div>
  );
};
