import React, { useEffect, useRef, useState } from "react";
import { MainLayout } from "@/app/layouts/MainLayout";
import { useChatSessions } from "@/features/chat-ai/hooks/useChatSessions";
import { useFileAttachments } from "@/features/chat-ai/hooks/useFileAttachments";
import { useChatSender } from "@/features/chat-ai/hooks/useChatSender";
import { useReceiptScanHandlers } from "@/features/chat-ai/hooks/useReceiptScanHandlers";
import { ChatHeader } from "@/features/chat-ai/components/ChatHeader";
import { ChatHistorySidebar } from "@/features/chat-ai/components/ChatHistorySidebar";
import { QuickPromptsBar } from "@/features/chat-ai/components/QuickPromptsBar";
import { ChatMessagesArea } from "@/features/chat-ai/components/ChatMessagesArea";
import { ChatInputBar } from "@/features/chat-ai/components/ChatInputBar";

export const ChatAIPage: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
    sessions,
    activeSessionId,
    setActiveSessionId,
    messages,
    updateActiveSessionMessages,
    handleNewChat: handleSessionNewChat,
    handleDeleteSession,
    handleClearAllHistory,
    handleResetCurrentChat,
  } = useChatSessions();

  const {
    attachments,
    setAttachments,
    showScanPanel,
    setShowScanPanel,
    handleFileSelect,
  } = useFileAttachments({ updateActiveSessionMessages, fileInputRef });

  const {
    inputValue,
    setInputValue,
    isTyping,
    setIsTyping,
    copiedId,
    handleSend,
    handleCopy,
  } = useChatSender({
    updateActiveSessionMessages,
    activeSessionId,
    attachments,
    setAttachments,
    setShowScanPanel,
  });

  const { handleDemoScan, handleVerifyReceipt, handleRejectReceipt } =
    useReceiptScanHandlers({
      updateActiveSessionMessages,
      setShowScanPanel,
      setIsTyping,
    });

  // Responsive initial state: sidebar open on desktop (lg+), closed on mobile/tablet
  const [showHistorySidebar, setShowHistorySidebar] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth >= 1024;
    }
    return false;
  });

  const [searchHistory, setSearchHistory] = useState<string>("");

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleNewChat = () => {
    handleSessionNewChat();
    setShowScanPanel(false);
    // On mobile screens, automatically close drawer after creating new chat
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setShowHistorySidebar(false);
    }
  };

  const handleSelectSession = (sessionId: string) => {
    setActiveSessionId(sessionId);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setShowHistorySidebar(false);
    }
  };

  const filteredSessions = sessions.filter((s) =>
    s.title.toLowerCase().includes(searchHistory.toLowerCase()),
  );

  return (
    <MainLayout>
      <div className="pt-5 flex flex-col h-[calc(100dvh-130px)] sm:h-[calc(100dvh-140px)] lg:h-[calc(100vh-100px)] min-h-[500px] text-slate-800 selection:bg-[#337DBC]/10 relative">
        {/* ===== HEADER BAR ===== */}
        <ChatHeader
          sessionsCount={sessions.length}
          showHistorySidebar={showHistorySidebar}
          onToggleHistory={() => setShowHistorySidebar((v) => !v)}
          onNewChat={handleNewChat}
          onResetCurrentChat={handleResetCurrentChat}
        />

        {/* ===== MAIN BODY (SIDEBAR + CHAT AREA) ===== */}
        <div className="flex-1 flex gap-2 sm:gap-3 min-h-0 relative overflow-hidden">
          {/* ===================== HISTORY SIDEBAR (DESKTOP PANEL & MOBILE DRAWER) ===================== */}
          {showHistorySidebar && (
            <ChatHistorySidebar
              sessions={sessions}
              filteredSessions={filteredSessions}
              activeSessionId={activeSessionId}
              showHistorySidebar={showHistorySidebar}
              searchHistory={searchHistory}
              onSearchChange={setSearchHistory}
              onClose={() => setShowHistorySidebar(false)}
              onNewChat={handleNewChat}
              onClearAllHistory={handleClearAllHistory}
              onDeleteSession={handleDeleteSession}
              onSelectSession={handleSelectSession}
            />
          )}

          {/* ===================== CHAT MAIN CONTAINER ===================== */}
          <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
            {/* Quick Prompts Carousel */}
            <QuickPromptsBar onSelectPrompt={handleSend} />

            {/* Chat Messages Area */}
            <ChatMessagesArea
              messages={messages}
              copiedId={copiedId}
              isTyping={isTyping}
              showScanPanel={showScanPanel}
              onCopy={handleCopy}
              onVerifyReceipt={handleVerifyReceipt}
              onRejectReceipt={handleRejectReceipt}
              onSend={handleSend}
              onCloseScanPanel={() => setShowScanPanel(false)}
              onFileSelect={handleFileSelect}
              onDemoScan={handleDemoScan}
              messagesEndRef={messagesEndRef}
            />

            {/* Input Bar */}
            <ChatInputBar
              attachments={attachments}
              onClearAttachments={() => setAttachments([])}
              onFileSelect={handleFileSelect}
              showScanPanel={showScanPanel}
              onToggleScanPanel={() => setShowScanPanel((v) => !v)}
              inputValue={inputValue}
              onInputChange={setInputValue}
              onSend={handleSend}
              isTyping={isTyping}
              fileInputRef={fileInputRef}
              textareaRef={textareaRef}
            />
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
