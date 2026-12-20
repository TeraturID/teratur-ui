import React from "react";
import { History, X, Plus, Search, MessageSquare, Trash2 } from "lucide-react";
import type { ChatSession } from "@/features/chat-ai/types";
import { ChatSessionItem } from "@/features/chat-ai/components/ChatSessionItem";

interface ChatHistorySidebarProps {
  sessions: ChatSession[];
  filteredSessions: ChatSession[];
  activeSessionId: string;
  showHistorySidebar: boolean;
  searchHistory: string;
  onSearchChange: (value: string) => void;
  onClose: () => void;
  onNewChat: () => void;
  onClearAllHistory: () => void;
  onDeleteSession: (sessionId: string, e: React.MouseEvent) => void;
  onSelectSession: (sessionId: string) => void;
}

export const ChatHistorySidebar: React.FC<ChatHistorySidebarProps> = ({
  sessions,
  filteredSessions,
  activeSessionId,
  showHistorySidebar,
  searchHistory,
  onSearchChange,
  onClose,
  onNewChat,
  onClearAllHistory,
  onDeleteSession,
  onSelectSession,
}) => (
  <>
    {/* Mobile Backdrop Overlay */}
    <div
      className="lg:hidden fixed inset-0 bg-[#0A0A0A]/60 backdrop-blur-xs z-[1050] transition-opacity duration-300"
      onClick={onClose}
    />

    {/* History Panel */}
    <aside
      className={`fixed lg:relative inset-y-0 left-0 z-[1100] lg:z-auto w-[85vw] max-w-[320px] sm:w-80 lg:w-72 xl:w-80 bg-white border-r lg:border border-[#E2E2E2]/80 rounded-r-2xl lg:rounded-2xl shadow-2xl lg:shadow-xs flex flex-col p-3.5 pt-[max(env(safe-area-inset-top),16px)] lg:pt-3.5 pb-[max(env(safe-area-inset-bottom),16px)] lg:pb-3.5 transition-transform duration-300 ease-in-out shrink-0 h-full ${
        showHistorySidebar
          ? "translate-x-0"
          : "-translate-x-full lg:translate-x-0"
      }`}
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E2E2E2] shrink-0">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-[#EBF3FF] text-[#0066FF]">
            <History className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs font-extrabold text-[#0A0A0A]">
              Riwayat Chat AI
            </h2>
            <p className="text-[10px] text-[#525252]">
              {sessions.length} sesi percakapan
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center text-[#525252] hover:text-[#525252] rounded-lg hover:bg-[#F6F6F6] active:scale-95 transition cursor-pointer"
          title="Tutup Riwayat"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Action: New Chat Button in Sidebar */}
      <button
        onClick={onNewChat}
        className="w-full py-2 px-3 bg-[#0066FF] hover:bg-[#0052CC] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition shadow-xs mb-2 cursor-pointer active:scale-95 shrink-0"
      >
        <Plus className="w-4 h-4" />
        <span>Mulai Percakapan Baru</span>
      </button>

      {/* Search History Filter */}
      <div className="relative mb-2 shrink-0">
        <Search className="w-3.5 h-3.5 text-[#525252] absolute left-2.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Cari riwayat..."
          value={searchHistory}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#F6F6F6] border border-[#E2E2E2] rounded-xl focus:outline-none focus:border-[#0066FF] text-[#0A0A0A] placeholder:text-[#525252]"
        />
        {searchHistory && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-[#525252] hover:text-[#525252]"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Session List */}
      <div className="flex-1 overflow-y-auto space-y-1.5 pr-0.5 scrollbar-thin">
        {filteredSessions.length === 0 ? (
          <div className="py-8 text-center text-[#525252]">
            <MessageSquare className="w-6 h-6 mx-auto mb-1 opacity-50" />
            <p className="text-xs font-medium">Tidak ada riwayat</p>
          </div>
        ) : (
          filteredSessions.map((session) => (
            <ChatSessionItem
              key={session.id}
              session={session}
              isActive={session.id === activeSessionId}
              onSelect={onSelectSession}
              onDelete={onDeleteSession}
            />
          ))
        )}
      </div>

      {/* Sidebar Footer */}
      <div className="pt-2 mt-2 border-t border-[#E2E2E2] shrink-0 flex items-center justify-between text-[11px]">
        <span className="text-[#525252] font-medium">
          Tersimpan di Lokal
        </span>
        <button
          onClick={onClearAllHistory}
          className="text-[#525252] hover:text-rose-600 font-bold transition flex items-center gap-1 cursor-pointer"
        >
          <Trash2 className="w-3 h-3" />
          <span>Hapus Semua</span>
        </button>
      </div>
    </aside>
  </>
);
