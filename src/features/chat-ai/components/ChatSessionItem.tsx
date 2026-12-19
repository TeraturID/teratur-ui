import React from "react";
import { MessageSquare, Trash2 } from "lucide-react";
import type { ChatSession } from "@/features/chat-ai/types";

interface ChatSessionItemProps {
  session: ChatSession;
  isActive: boolean;
  onSelect: (sessionId: string) => void;
  onDelete: (sessionId: string, e: React.MouseEvent) => void;
}

export const ChatSessionItem: React.FC<ChatSessionItemProps> = ({
  session,
  isActive,
  onSelect,
  onDelete,
}) => {
  const messageCount = session.messages.length;
  return (
    <div
      onClick={() => onSelect(session.id)}
      className={`group relative flex items-start gap-2.5 p-2.5 rounded-xl border transition-[background-color,border-color,translate,scale,box-shadow] duration-200 ease-out cursor-pointer active:scale-[0.99] ${
        isActive
          ? "bg-blue-50/80 border-[#337DBC] shadow-xs"
          : "bg-slate-50/50 border-slate-200/70 hover:bg-slate-100/80 hover:border-slate-300"
      }`}
    >
      <MessageSquare
        className={`w-4 h-4 mt-0.5 shrink-0 ${
          isActive
            ? "text-[#337DBC]"
            : "text-slate-400 group-hover:text-slate-600"
        }`}
      />

      <div className="flex-1 min-w-0 pr-5">
        <p
          className={`text-xs font-bold truncate leading-tight ${
            isActive ? "text-[#337DBC]" : "text-slate-800"
          }`}
        >
          {session.title}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[10px] text-slate-400 font-medium">
            {session.createdAt}
          </span>
          <span className="text-[9px] bg-white border border-slate-200 text-slate-500 font-bold px-1.5 rounded-full">
            {messageCount} pesan
          </span>
        </div>
      </div>

      {/* Delete Session Icon */}
      <button
        onClick={(e) => onDelete(session.id, e)}
        className="absolute right-2 top-2.5 p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition opacity-100 lg:opacity-0 lg:group-hover:opacity-100 cursor-pointer"
        title="Hapus Percakapan"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
