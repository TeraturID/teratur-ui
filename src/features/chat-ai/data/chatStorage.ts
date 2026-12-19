import type { ChatMessage, ChatSession } from "@/features/chat-ai/types";
import { now } from "@/features/chat-ai/data/chatHelpers";
import { DEFAULT_SESSIONS, INITIAL_MESSAGES } from "@/features/chat-ai/data/initialMessages";

export const CHAT_HISTORY_STORAGE_KEY = "teratur_chat_history_v1";

export const loadChatSessions = (): ChatSession[] => {
  try {
    const saved = localStorage.getItem(CHAT_HISTORY_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.error("Gagal membaca history dari localStorage:", e);
  }
  return DEFAULT_SESSIONS;
};

export const saveChatSessions = (sessions: ChatSession[]) => {
  try {
    localStorage.setItem(CHAT_HISTORY_STORAGE_KEY, JSON.stringify(sessions));
  } catch (e) {
    console.error("Gagal menyimpan history ke localStorage:", e);
  }
};

export const createFreshSession = (): ChatSession => {
  const newId = `session-${Date.now()}`;
  return {
    id: newId,
    title: "Percakapan Utama AI",
    createdAt: "Hari ini",
    updatedAt: now(),
    messages: INITIAL_MESSAGES,
  };
};

export const createNewChatSession = (): ChatSession => {
  const newId = `session-${Date.now()}`;
  return {
    id: newId,
    title: "Percakapan Baru",
    createdAt: "Hari ini, " + now(),
    updatedAt: now(),
    messages: [
      {
        id: `msg-${Date.now()}`,
        sender: "ai",
        text: "Halo! Sesi baru dimulai 👋 Ada yang bisa saya bantu terkait keuangan, omset, stok, atau scan struk hari ini?",
        timestamp: now(),
        suggestions: [
          "Analisis Omset Hari Ini",
          "Cek Stok Kritis",
          "Scan Nota Pengeluaran",
        ],
      },
    ],
  };
};

export const resolveSessionTitle = (
  title: string,
  updatedMsgs: ChatMessage[],
): string => {
  let updatedTitle = title;
  if (
    (title === "Percakapan Baru" || title === "Percakapan Utama AI") &&
    updatedMsgs.length > 1
  ) {
    const firstUserMsg = updatedMsgs.find((m) => m.sender === "user");
    if (firstUserMsg) {
      const cleanText = firstUserMsg.text
        .replace(/^[📷📊📦💰🎯💡\s]+/u, "")
        .trim();
      updatedTitle =
        cleanText.slice(0, 30) + (cleanText.length > 30 ? "..." : "");
    }
  }
  return updatedTitle;
};
