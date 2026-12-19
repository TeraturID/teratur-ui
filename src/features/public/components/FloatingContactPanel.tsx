import React from "react";
import { MessageSquare, Minus } from "lucide-react";
import type { TopicOption } from "@/features/public/data/contactTopics";
import { FloatingContactTopicMenu } from "./FloatingContactTopicMenu";
import { FloatingContactWhatsApp } from "./FloatingContactWhatsApp";

interface FloatingContactPanelProps {
  selectedTopic: TopicOption | null;
  onClose: () => void;
  onSelectTopic: (topic: TopicOption) => void;
  onBack: () => void;
  onWhatsAppRedirect: () => void;
}

export const FloatingContactPanel: React.FC<FloatingContactPanelProps> = ({
  selectedTopic,
  onClose,
  onSelectTopic,
  onBack,
  onWhatsAppRedirect,
}) => {
  return (
    <div
      className="w-[320px] sm:w-[350px] bg-white rounded-2xl shadow-[0_12px_48px_rgba(0,0,0,0.14)] border border-slate-200/80 overflow-hidden"
      style={{ animation: "floatIn 0.22s cubic-bezier(0.34,1.56,0.64,1) both" }}
    >
      <div
        className="px-5 py-4 flex items-center justify-between"
        style={{
          background: "linear-gradient(135deg, #5a9e3a 0%, #84C163 100%)",
        }}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-white font-extrabold text-sm leading-none tracking-tight">
              Teratur.Id
            </p>
            <p className="text-white/80 text-[11px] font-medium mt-0.5">
              Tim support siap membantu
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label="Tutup widget"
          className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors focus:outline-none"
        >
          <Minus className="w-3.5 h-3.5 text-white" />
        </button>
      </div>

      <div className="p-5 min-h-[280px] flex flex-col">
        {!selectedTopic ? (
          <FloatingContactTopicMenu
            onSelectTopic={onSelectTopic}
            onClose={onClose}
          />
        ) : (
          <FloatingContactWhatsApp
            selectedTopic={selectedTopic}
            onBack={onBack}
            onWhatsAppRedirect={onWhatsAppRedirect}
            onClose={onClose}
          />
        )}
      </div>
    </div>
  );
};
