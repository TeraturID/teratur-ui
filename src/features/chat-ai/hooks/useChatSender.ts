import { useCallback, useEffect, useRef, useState } from "react";
import type { Attachment, ChatMessage } from "@/features/chat-ai/types";
import { now } from "@/features/chat-ai/data/chatHelpers";
import { generateAiResponse } from "@/features/chat-ai/data/generateAiResponse";
import { useAi } from "@/features/chat-ai/hooks/useAi";

interface UseChatSenderParams {
  updateActiveSessionMessages: (
    updater: (prevMsgs: ChatMessage[]) => ChatMessage[],
  ) => void;
  activeSessionId: string;
  attachments: Attachment[];
  setAttachments: (value: Attachment[]) => void;
  setShowScanPanel: (value: boolean) => void;
}

export const useChatSender = ({
  updateActiveSessionMessages,
  activeSessionId,
  attachments,
  setAttachments,
  setShowScanPanel,
}: UseChatSenderParams) => {
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(
    () => () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    },
    [],
  );

  // Koneksi BE via useAi
  const { sendMessage } = useAi();

  const handleSend = useCallback(
    (textToSend?: string) => {
      const text = (textToSend || inputValue).trim();
      if (!text && attachments.length === 0) return;
      if (text === "__SCAN_RECEIPT__") {
        setShowScanPanel(true);
        return;
      }

      const userMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        sender: "user",
        text: text || "(Mengirim lampiran)",
        timestamp: now(),
        attachments: attachments.length > 0 ? [...attachments] : undefined,
      };

      updateActiveSessionMessages((prev) => [...prev, userMsg]);
      setInputValue("");
      setAttachments([]);
      setIsTyping(true);

      const proceedAi = async () => {
        try {
          const res = await sendMessage({
            message: text,
            conversationId: activeSessionId.startsWith("session-")
              ? undefined
              : activeSessionId,
          });
          if (res?.message?.text) {
            const aiMsg: ChatMessage = {
              id: res.message.id || `msg-${Date.now() + 1}`,
              sender: "ai",
              text: res.message.text,
              timestamp: now(),
              suggestions: res.message.suggestions || [
                "Cek Stok Kritis",
                "Analisis Omset",
              ],
            };
            updateActiveSessionMessages((prev) => [...prev, aiMsg]);
            setIsTyping(false);
            return;
          }
        } catch {
          // fallback to local response jika server offline / endpoint mock
        }

        const { text: aiText, suggestions } = generateAiResponse(text);
        const aiMsg: ChatMessage = {
          id: `msg-${Date.now() + 1}`,
          sender: "ai",
          text: aiText,
          timestamp: now(),
          suggestions,
        };
        updateActiveSessionMessages((prev) => [...prev, aiMsg]);
        setIsTyping(false);
      };

      timersRef.current.push(window.setTimeout(proceedAi, 800));
    },
    [
      inputValue,
      attachments,
      updateActiveSessionMessages,
      activeSessionId,
      sendMessage,
      setAttachments,
      setShowScanPanel,
    ],
  );

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    timersRef.current.push(
      window.setTimeout(() => setCopiedId(null), 2000),
    );
  };

  return {
    inputValue,
    setInputValue,
    isTyping,
    setIsTyping,
    copiedId,
    handleSend,
    handleCopy,
  };
};
