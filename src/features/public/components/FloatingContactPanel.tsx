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
    <div className="motion-pop-in w-[320px] overflow-hidden rounded-2xl border border-[#0A0A0A]/10 bg-white shadow-[0_24px_60px_rgba(10, 10, 10,0.2)] sm:w-[350px]">
      <div className="flex items-center justify-between bg-[#0A0A0A] px-5 py-4 text-white">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
            <MessageSquare className="h-4 w-4 text-[#48C92B]" />
          </div>
          <div>
            <p className="text-[0.84rem] font-semibold leading-none tracking-[-0.02em]">
              Teratur.Id
            </p>
            <p className="mt-1 text-[0.66rem] font-medium text-white/55">
              Tim support siap membantu
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label="Tutup widget"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
        >
          <Minus className="h-3.5 w-3.5 text-white" />
        </button>
      </div>

      <div className="flex min-h-[280px] flex-col p-5">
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
