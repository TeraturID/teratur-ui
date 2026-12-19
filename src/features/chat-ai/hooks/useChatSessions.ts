import { useCallback, useEffect, useState, type MouseEvent } from "react";
import type { ChatMessage, ChatSession } from "@/features/chat-ai/types";
import { now } from "@/features/chat-ai/data/chatHelpers";
import { DEFAULT_SESSIONS, INITIAL_MESSAGES } from "@/features/chat-ai/data/initialMessages";
import {
  CHAT_HISTORY_STORAGE_KEY,
  createFreshSession,
  createNewChatSession,
  loadChatSessions,
  resolveSessionTitle,
  saveChatSessions,
} from "@/features/chat-ai/data/chatStorage";

export const useChatSessions = () => {
  const [sessions, setSessions] = useState<ChatSession[]>(loadChatSessions);

  const [activeSessionId, setActiveSessionId] = useState<string>(
    () => sessions[0]?.id || "session-active",
  );

  const activeSession =
    sessions.find((s) => s.id === activeSessionId) ||
    sessions[0] ||
    DEFAULT_SESSIONS[0];
  const messages = activeSession ? activeSession.messages : INITIAL_MESSAGES;

  useEffect(() => {
    saveChatSessions(sessions);
  }, [sessions]);

  const updateActiveSessionMessages = useCallback(
    (updater: (prevMsgs: ChatMessage[]) => ChatMessage[]) => {
      setSessions((prevSessions) =>
        prevSessions.map((session) => {
          if (session.id === activeSessionId) {
            const updatedMsgs = updater(session.messages);
            const updatedTitle = resolveSessionTitle(session.title, updatedMsgs);
            return {
              ...session,
              title: updatedTitle || session.title,
              updatedAt: now(),
              messages: updatedMsgs,
            };
          }
          return session;
        }),
      );
    },
    [activeSessionId],
  );

  const handleNewChat = () => {
    const newSession = createNewChatSession();
    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
  };

  const handleDeleteSession = (sessionId: string, e: MouseEvent) => {
    e.stopPropagation();
    setSessions((prev) => {
      const filtered = prev.filter((s) => s.id !== sessionId);
      if (filtered.length === 0) {
        const freshSession = createFreshSession();
        setActiveSessionId(freshSession.id);
        return [freshSession];
      }
      if (activeSessionId === sessionId) {
        setActiveSessionId(filtered[0].id);
      }
      return filtered;
    });
  };

  const handleClearAllHistory = () => {
    if (
      window.confirm(
        "Apakah Anda yakin ingin menghapus seluruh riwayat percakapan AI?",
      )
    ) {
      const freshSession = createFreshSession();
      setSessions([freshSession]);
      setActiveSessionId(freshSession.id);
      localStorage.removeItem(CHAT_HISTORY_STORAGE_KEY);
    }
  };

  const handleResetCurrentChat = () => {
    updateActiveSessionMessages(() => INITIAL_MESSAGES);
  };

  return {
    sessions,
    activeSessionId,
    setActiveSessionId,
    messages,
    updateActiveSessionMessages,
    handleNewChat,
    handleDeleteSession,
    handleClearAllHistory,
    handleResetCurrentChat,
  };
};
