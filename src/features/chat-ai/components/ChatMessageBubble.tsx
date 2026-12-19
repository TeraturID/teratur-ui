import React from "react";
import { User, Copy, Check, Loader2, FileText } from "lucide-react";
import { IloveTeraturLogo } from "@/shared/assets";
import type { ChatMessage } from "@/features/chat-ai/types";
import { ReceiptVerifyCard } from "@/features/chat-ai/components/ReceiptVerifyCard";

interface ChatMessageBubbleProps {
  msg: ChatMessage;
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
  onVerifyReceipt: (msgId: string) => void;
  onRejectReceipt: (msgId: string) => void;
  onSend: (textToSend?: string) => void;
}

export const ChatMessageBubble: React.FC<ChatMessageBubbleProps> = ({
  msg,
  copiedId,
  onCopy,
  onVerifyReceipt,
  onRejectReceipt,
  onSend,
}) => (
  <div
    className={`flex items-start gap-2 sm:gap-2.5 ${
      msg.sender === "user" ? "flex-row-reverse" : "flex-row"
    }`}
  >
    {/* Avatar */}
    <div
      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 text-white font-bold text-xs shadow-xs ${
        msg.sender === "user" ? "bg-[#337DBC]" : ""
      }`}
    >
      {msg.sender === "user" ? (
        <User className="w-3.5 h-3.5" />
      ) : (
        <img
          src={IloveTeraturLogo}
          alt="AI"
          className="w-full h-full object-contain"
        />
      )}
    </div>

    {/* Bubble */}
    <div
      className={`max-w-[92%] xs:max-w-[85%] sm:max-w-[78%] md:max-w-[72%] space-y-1 ${
        msg.sender === "user" ? "items-end text-right" : "items-start"
      }`}
    >
      <div
        className={`motion-enter p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl text-xs sm:text-[13px] leading-relaxed shadow-2xs whitespace-pre-line text-left ${
          msg.sender === "user"
            ? "bg-[#337DBC] text-white rounded-tr-xs font-medium"
            : "bg-slate-50 text-slate-800 border border-slate-200/70 rounded-tl-xs"
        }`}
      >
        {msg.text}

        {/* Attachments */}
        {msg.attachments &&
          msg.attachments.map((att) => (
            <div key={att.id} className="mt-2">
              {att.preview && att.type === "receipt_scan" && (
                <div className="relative">
                  <img
                    src={att.preview}
                    alt={att.name}
                    className="max-h-36 sm:max-h-48 rounded-xl border border-white/30 object-contain bg-white/10 mt-1"
                  />
                  {att.isScanning && (
                    <div className="absolute inset-0 bg-slate-900/60 rounded-xl flex flex-col items-center justify-center gap-2">
                      <Loader2 className="w-6 h-6 text-white animate-spin" />
                      <p className="text-white text-[11px] font-bold">
                        AI Memindai Struk...
                      </p>
                    </div>
                  )}
                </div>
              )}
              {att.type === "pdf" && (
                <div className="mt-2 inline-flex items-center gap-2 bg-white/20 border border-white/30 rounded-lg px-2.5 py-1.5">
                  <FileText className="w-4 h-4" />
                  <span className="text-xs font-semibold">
                    {att.name}
                  </span>
                </div>
              )}
            </div>
          ))}
      </div>

      {/* Receipt Verification Card */}
      {msg.sender === "ai" &&
        msg.isReceiptScan &&
        msg.receiptData && (
          <ReceiptVerifyCard
            receiptData={msg.receiptData}
            previewImg={msg.attachments?.[0]?.preview}
            messageId={msg.id}
            onVerify={onVerifyReceipt}
            onReject={onRejectReceipt}
            verified={msg.receiptVerified}
            saved={msg.receiptSaved}
          />
        )}

      {/* Timestamp & Copy Button */}
      <div
        className={`flex items-center gap-2 text-[10px] text-slate-400 px-1 ${
          msg.sender === "user" ? "justify-end" : "justify-start"
        }`}
      >
        <span>{msg.timestamp}</span>
        {msg.sender === "ai" && (
          <button
            onClick={() => onCopy(msg.id, msg.text)}
            className="hover:text-[#337DBC] transition flex items-center gap-0.5 cursor-pointer"
          >
            {copiedId === msg.id ? (
              <Check className="w-3 h-3 text-emerald-600" />
            ) : (
              <Copy className="w-3 h-3" />
            )}
            <span>
              {copiedId === msg.id ? "Tersalin" : "Salin"}
            </span>
          </button>
        )}
      </div>

      {/* Suggestion Pills */}
      {msg.suggestions && msg.suggestions.length > 0 && (
        <div className="flex flex-wrap gap-1 pt-1.5">
          {msg.suggestions.map((sug, i) => (
            <button
              key={i}
              onClick={() => onSend(sug)}
              className="text-[10px] sm:text-[11px] font-bold bg-blue-50 hover:bg-[#337DBC] text-[#337DBC] hover:text-white px-2 py-1 sm:px-2.5 sm:py-1 rounded-lg border border-blue-200/60 transition-[color,background-color,border-color,translate,scale] duration-200 active:scale-95 hover:-translate-y-px cursor-pointer text-left"
            >
              💡 {sug}
            </button>
          ))}
        </div>
      )}
    </div>
  </div>
);
