import { useCallback, useEffect, useRef, useState } from "react";
import { message as antdMessage } from "antd";
import type { ChatMessage } from "@/features/chat-ai/types";
import { useAi } from "@/features/chat-ai/hooks/useAi";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";

const formatTime = () =>
  new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

const makeWelcomeMessage = (): ChatMessage => ({
  id: `welcome-${Date.now()}`,
  sender: "ai",
  text: "Halo! Saya Asisten Keuangan AI TERATUR. Saya bisa membantu menganalisis omset, stok kritis, HPP, dan ide bundling berdasarkan data outlet Anda.",
  timestamp: formatTime(),
  suggestions: [
    "Stok kritis apa saja?",
    "Menu apa yang paling laris?",
    "Beri ide bundling",
  ],
});

export const useChatSender = () => {
  const { sendMessage, resetConversation, isThinking } = useAi();
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    makeWelcomeMessage(),
  ]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [isResetting, setIsResetting] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    },
    [],
  );

  const handleSend = useCallback(
    async (textToSend?: string) => {
      const text = (textToSend ?? inputValue).trim();
      if (!text || isThinking || isResetting) return;

      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        sender: "user",
        text,
        timestamp: formatTime(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setInputValue("");

      try {
        const res = await sendMessage({
          message: text,
          conversationId: conversationId ?? undefined,
          clientMessageId: `msg-${Date.now()}`,
        });
        setConversationId(res.conversationId);
        const suggestions = res.message.suggestions?.length
          ? res.message.suggestions
          : undefined;
        setMessages((prev) => [
          ...prev,
          {
            id: res.message.id,
            sender: "ai",
            text: res.message.text,
            timestamp: formatTime(),
            suggestions,
          },
        ]);
      } catch (error) {
        const errText = getApiErrorMessage(
          error,
          "Maaf, asisten AI tidak dapat dihubungi. Coba lagi beberapa saat.",
        );
        setMessages((prev) => [
          ...prev,
          {
            id: `error-${Date.now()}`,
            sender: "ai",
            text: errText,
            timestamp: formatTime(),
          },
        ]);
      }
    },
    [inputValue, isThinking, isResetting, conversationId, sendMessage],
  );

  const handleNewChat = useCallback(() => {
    if (isThinking || isResetting) return;
    setConversationId(null);
    setMessages([makeWelcomeMessage()]);
    setInputValue("");
  }, [isThinking, isResetting]);

  const handleResetCurrentChat = useCallback(async () => {
    if (isThinking || isResetting) return;
    if (!conversationId) {
      setMessages([makeWelcomeMessage()]);
      setInputValue("");
      return;
    }
    setIsResetting(true);
    try {
      const res = await resetConversation(conversationId);
      setConversationId(res.conversationId);
      setMessages([makeWelcomeMessage()]);
      setInputValue("");
      antdMessage.success("Percakapan berhasil direset.");
    } catch (error) {
      antdMessage.error(
        getApiErrorMessage(error, "Gagal mereset percakapan."),
      );
    } finally {
      setIsResetting(false);
    }
  }, [conversationId, isThinking, isResetting, resetConversation]);

  const handleCopy = useCallback((id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId(null);
      copyTimerRef.current = null;
    }, 2000);
  }, []);

  return {
    inputValue,
    setInputValue,
    messages,
    isThinking,
    isResetting,
    copiedId,
    handleSend,
    handleNewChat,
    handleResetCurrentChat,
    handleCopy,
  };
};
