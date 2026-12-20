import React, { useEffect, useRef } from "react";
import { MainLayout } from "@/app/layouts/MainLayout";
import { useChatSender } from "@/features/chat-ai/hooks/useChatSender";
import { ChatHeader } from "@/features/chat-ai/components/ChatHeader";
import { QuickPromptsBar } from "@/features/chat-ai/components/QuickPromptsBar";
import { ChatMessagesArea } from "@/features/chat-ai/components/ChatMessagesArea";
import { ChatInputBar } from "@/features/chat-ai/components/ChatInputBar";

export const ChatAIPage: React.FC = () => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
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
  } = useChatSender();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  return (
    <MainLayout>
      <div className="pt-5 flex flex-col h-[calc(100dvh-130px)] sm:h-[calc(100dvh-140px)] lg:h-[calc(100vh-100px)] min-h-[500px] text-[#0A0A0A] selection:bg-[#0066FF]/10 relative">
        <ChatHeader
          onNewChat={handleNewChat}
          onResetCurrentChat={handleResetCurrentChat}
          isResetting={isResetting}
        />

        <div className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
          <QuickPromptsBar onSelectPrompt={handleSend} />

          <ChatMessagesArea
            messages={messages}
            copiedId={copiedId}
            isTyping={isThinking}
            onCopy={handleCopy}
            onSend={handleSend}
            messagesEndRef={messagesEndRef}
          />

          <ChatInputBar
            inputValue={inputValue}
            onInputChange={setInputValue}
            onSend={handleSend}
            isTyping={isThinking || isResetting}
            textareaRef={textareaRef}
          />
        </div>
      </div>
    </MainLayout>
  );
};
