import React, { type ChangeEvent, type RefObject } from "react";
import {
  Paperclip,
  Image,
  Send,
  FileText,
  X,
  Loader2,
  ShoppingCart,
  BarChart2,
} from "lucide-react";
import type { Attachment } from "@/features/chat-ai/types";

interface ChatInputBarProps {
  attachments: Attachment[];
  onClearAttachments: () => void;
  onFileSelect: (e: ChangeEvent<HTMLInputElement>) => void;
  showScanPanel: boolean;
  onToggleScanPanel: () => void;
  inputValue: string;
  onInputChange: (value: string) => void;
  onSend: (textToSend?: string) => void;
  isTyping: boolean;
  fileInputRef: RefObject<HTMLInputElement | null>;
  textareaRef: RefObject<HTMLTextAreaElement | null>;
}

export const ChatInputBar: React.FC<ChatInputBarProps> = ({
  attachments,
  onClearAttachments,
  onFileSelect,
  showScanPanel,
  onToggleScanPanel,
  inputValue,
  onInputChange,
  onSend,
  isTyping,
  fileInputRef,
  textareaRef,
}) => (
  <div className="bg-white rounded-xl sm:rounded-2xl border border-[#E2E2E2]/80 shadow-xs shrink-0 overflow-hidden">
    {/* Attachment Preview */}
    {attachments.length > 0 && (
      <div className="px-3 pt-2.5 flex gap-2 flex-wrap">
        {attachments.map((att) => (
          <div key={att.id} className="relative">
            {att.preview ? (
              <div className="relative">
                <img
                  src={att.preview}
                  alt={att.name}
                  className="h-10 w-10 sm:h-12 sm:w-12 object-cover rounded-lg border border-[#E2E2E2]"
                />
                {att.isScanning && (
                  <div className="absolute inset-0 bg-[#0A0A0A]/50 rounded-lg flex items-center justify-center">
                    <Loader2 className="w-4 h-4 text-white animate-spin" />
                  </div>
                )}
              </div>
            ) : (
              <div className="h-9 sm:h-10 px-2 sm:px-2.5 bg-[#F6F6F6] rounded-lg border border-[#E2E2E2] flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#525252]" />
                <span className="text-[10px] sm:text-[11px] font-medium text-[#525252] max-w-[80px] sm:max-w-[120px] truncate">
                  {att.name}
                </span>
              </div>
            )}
            {!att.isScanning && (
              <button
                onClick={onClearAttachments}
                className="absolute -top-1 -right-1 w-4 h-4 bg-[#262626] text-white rounded-full flex items-center justify-center cursor-pointer"
              >
                <X className="w-2.5 h-2.5" />
              </button>
            )}
          </div>
        ))}
      </div>
    )}

    <div className="flex items-center gap-1 sm:gap-2 p-1.5 sm:p-2.5">
      <button
        onClick={() => fileInputRef.current?.click()}
        className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-[#525252] hover:text-[#0066FF] hover:bg-[#EBF3FF] rounded-lg transition shrink-0 cursor-pointer"
        title="Upload Foto Struk / File"
      >
        <Paperclip className="w-4 h-4" />
      </button>

      <button
        onClick={onToggleScanPanel}
        className={`w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg transition shrink-0 cursor-pointer ${
          showScanPanel
            ? "bg-[#0066FF] text-white"
            : "text-[#0066FF] hover:bg-[#EBF3FF]"
        }`}
        title="Scan Struk AI"
      >
        <Image className="w-4 h-4" />
      </button>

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
        placeholder="Tanya stok, omset, HPP, atau upload struk..."
        className="flex-1 px-2 py-1.5 text-xs sm:text-sm bg-transparent border-0 focus:outline-none focus:ring-0 resize-none text-[#0A0A0A] placeholder:text-[#525252] min-h-[36px] max-h-24 leading-normal"
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.pdf,.csv,.xlsx"
        onChange={onFileSelect}
        className="hidden"
      />

      <button
        onClick={() => onSend()}
        disabled={
          (!inputValue.trim() && attachments.length === 0) || isTyping
        }
        className={`h-8 w-8 sm:h-auto sm:w-auto p-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shrink-0 cursor-pointer ${
          (inputValue.trim() || attachments.length > 0) && !isTyping
            ? "bg-[#0066FF] hover:bg-[#0052CC] text-white shadow-xs active:scale-95"
            : "bg-[#F6F6F6] text-[#525252] cursor-not-allowed"
        }`}
        title="Kirim Pesan"
      >
        <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        <span className="hidden sm:inline">Kirim</span>
      </button>
    </div>

    {/* Bottom Hint */}
    <div className="hidden sm:flex px-3 pb-2 items-center gap-3 flex-wrap border-t border-[#E2E2E2]/60 pt-1.5">
      <div className="flex items-center gap-1 text-[10px] text-[#525252]">
        <Paperclip className="w-3 h-3" />
        <span>Upload foto struk untuk scan AI</span>
      </div>
      <div className="flex items-center gap-1 text-[10px] text-[#525252]">
        <ShoppingCart className="w-3 h-3" />
        <span>Tanya analisis keuangan bisnis</span>
      </div>
      <div className="flex items-center gap-1 text-[10px] text-[#525252]">
        <BarChart2 className="w-3 h-3" />
        <span>Laporan omset real-time</span>
      </div>
    </div>
  </div>
);
