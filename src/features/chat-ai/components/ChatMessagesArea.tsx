import React, { type ChangeEvent, type RefObject } from "react";
import type { ChatMessage, ExtractedReceiptData } from "@/features/chat-ai/types";
import { ChatMessageBubble } from "@/features/chat-ai/components/ChatMessageBubble";
import { ChatTypingIndicator } from "@/features/chat-ai/components/ChatTypingIndicator";
import { ScanReceiptPanel } from "@/features/chat-ai/components/ScanReceiptPanel";

interface ChatMessagesAreaProps {
  messages: ChatMessage[];
  copiedId: string | null;
  isTyping: boolean;
  showScanPanel: boolean;
  onCopy: (id: string, text: string) => void;
  onVerifyReceipt: (msgId: string) => void;
  onRejectReceipt: (msgId: string) => void;
  onSend: (textToSend?: string) => void;
  onCloseScanPanel: () => void;
  onFileSelect: (e: ChangeEvent<HTMLInputElement>) => void;
  onDemoScan: (preset: ExtractedReceiptData, idx: number) => void;
  messagesEndRef: RefObject<HTMLDivElement | null>;
}

export const ChatMessagesArea: React.FC<ChatMessagesAreaProps> = ({
  messages,
  copiedId,
  isTyping,
  showScanPanel,
  onCopy,
  onVerifyReceipt,
  onRejectReceipt,
  onSend,
  onCloseScanPanel,
  onFileSelect,
  onDemoScan,
  messagesEndRef,
}) => (
  <div className="flex-1 overflow-y-auto p-2.5 sm:p-4 bg-white rounded-xl sm:rounded-2xl border border-[#E2E2E2]/80 shadow-xs space-y-3 sm:space-y-4 my-1 sm:my-1.5">
    {messages.map((msg) => (
      <ChatMessageBubble
        key={msg.id}
        msg={msg}
        copiedId={copiedId}
        onCopy={onCopy}
        onVerifyReceipt={onVerifyReceipt}
        onRejectReceipt={onRejectReceipt}
        onSend={onSend}
      />
    ))}

    {/* Typing Indicator */}
    {isTyping && <ChatTypingIndicator />}

    {/* Scan Struk Panel */}
    {showScanPanel && (
      <ScanReceiptPanel
        onClose={onCloseScanPanel}
        onFileSelect={onFileSelect}
        onDemoScan={onDemoScan}
      />
    )}

    <div ref={messagesEndRef} />
  </div>
);
