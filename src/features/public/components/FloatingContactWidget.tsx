import React, { useState } from "react";
import { MessageSquare, X } from "lucide-react";
import {
  WHATSAPP_NUMBER,
  type TopicOption,
} from "@/features/public/data/contactTopics";
import { FloatingContactPanel } from "./FloatingContactPanel";

export const FloatingContactWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedTopic, setSelectedTopic] = useState<TopicOption | null>(null);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => setSelectedTopic(null), 250);
  };

  const handleWhatsAppRedirect = () => {
    const text = selectedTopic
      ? selectedTopic.waMessage
      : "Halo tim Teratur.Id! Saya butuh bantuan.";
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans antialiased flex flex-col items-end gap-3">
      {isOpen && (
        <FloatingContactPanel
          selectedTopic={selectedTopic}
          onClose={handleClose}
          onSelectTopic={setSelectedTopic}
          onBack={() => setSelectedTopic(null)}
          onWhatsAppRedirect={handleWhatsAppRedirect}
        />
      )}

      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Tutup widget kontak" : "Hubungi kami"}
        className={`flex items-center gap-2.5 px-5 py-3.5 rounded-xl shadow-[0_6px_24px_rgba(132,193,99,0.40)] transition-all duration-200 focus:outline-none active:scale-[0.97] ${
          isOpen
            ? "bg-slate-800 hover:bg-slate-700 text-white"
            : "bg-[#84C163] hover:bg-[#72ad52] text-white"
        }`}
        style={{ animation: "floatIn 0.3s cubic-bezier(0.34,1.56,0.64,1) both" }}
      >
        {isOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <MessageSquare className="w-5 h-5" />
        )}
        <span className="font-bold text-[14px] tracking-tight">
          {isOpen ? "Tutup" : "Hubungi kami"}
        </span>
      </button>

      <style>{`
        @keyframes floatIn {
          from {
            opacity: 0;
            transform: translateY(16px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
};
