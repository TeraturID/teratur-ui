import React from "react";
import { User, Copy, Check } from "lucide-react";
import { IloveTeraturLogo } from "@/shared/assets";
import type { ChatMessage } from "@/features/chat-ai/types";

interface ChatMessageBubbleProps {
  msg: ChatMessage;
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
  onSend: (textToSend?: string) => void;
}

export const ChatMessageBubble: React.FC<ChatMessageBubbleProps> = ({
  msg,
  copiedId,
  onCopy,
  onSend,
}) => (
  <div
    className={`flex items-start gap-2 sm:gap-2.5 ${
      msg.sender === "user" ? "flex-row-reverse" : "flex-row"
    }`}
  >
    <div
      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 text-white font-bold text-xs shadow-xs ${
        msg.sender === "user" ? "bg-[#0066FF]" : ""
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

    <div
      className={`max-w-[92%] xs:max-w-[85%] sm:max-w-[78%] md:max-w-[72%] space-y-1 ${
        msg.sender === "user" ? "items-end text-right" : "items-start"
      }`}
    >
      <div
        className={`motion-enter p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl text-xs sm:text-[13px] leading-relaxed shadow-2xs whitespace-pre-line text-left ${
          msg.sender === "user"
            ? "bg-[#0066FF] text-white rounded-tr-xs font-medium"
            : "bg-[#F6F6F6] text-[#0A0A0A] border border-[#E2E2E2]/70 rounded-tl-xs"
        }`}
      >
        {msg.text}
      </div>

      <div
        className={`flex items-center gap-2 text-[10px] text-[#525252] px-1 ${
          msg.sender === "user" ? "justify-end" : "justify-start"
        }`}
      >
        <span>{msg.timestamp}</span>
        {msg.sender === "ai" && (
          <button
            onClick={() => onCopy(msg.id, msg.text)}
            className="hover:text-[#0066FF] transition flex items-center gap-0.5 cursor-pointer"
          >
            {copiedId === msg.id ? (
              <Check className="w-3 h-3 text-[#1D7F0E]" />
            ) : (
              <Copy className="w-3 h-3" />
            )}
            <span>{copiedId === msg.id ? "Tersalin" : "Salin"}</span>
          </button>
        )}
      </div>

      {msg.suggestions && msg.suggestions.length > 0 && (
        <div className="flex flex-wrap gap-1 pt-1.5">
          {msg.suggestions.map((sug, i) => (
            <button
              key={i}
              onClick={() => onSend(sug)}
              className="text-[10px] sm:text-[11px] font-bold bg-[#EBF3FF] hover:bg-[#0066FF] text-[#0066FF] hover:text-white px-2 py-1 sm:px-2.5 sm:py-1 rounded-lg border border-[#0066FF]/20 transition-[color,background-color,border-color,translate,scale] duration-200 active:scale-95 hover:-translate-y-px cursor-pointer text-left"
            >
              💡 {sug}
            </button>
          ))}
        </div>
      )}
    </div>
  </div>
);
