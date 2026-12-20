import React, { useEffect, useRef, useState } from "react";
import { MessageSquare, X } from "lucide-react";
import {
  WHATSAPP_NUMBER,
  type TopicOption,
} from "@/features/public/data/contactTopics";
import { FloatingContactPanel } from "./FloatingContactPanel";

export const FloatingContactWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedTopic, setSelectedTopic] = useState<TopicOption | null>(null);
  const resetTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    },
    [],
  );

  const handleClose = () => {
    setIsOpen(false);
    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setSelectedTopic(null), 250);
  };

  const handleWhatsAppRedirect = () => {
    const text = selectedTopic
      ? selectedTopic.waMessage
      : "Halo tim Teratur.Id! Saya butuh bantuan.";
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 font-sans antialiased sm:bottom-6 sm:right-6">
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
        className={`motion-pop-in flex items-center gap-2.5 rounded-[0.9rem] border px-4 py-3.5 shadow-[0_14px_36px_rgba(0, 102, 255,0.32)] transition-[background-color,border-color,transform] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2 sm:px-5 ${
          isOpen
            ? "border-white/15 bg-[#0A0A0A] text-white hover:bg-[#141414]"
            : "border-transparent bg-[#0066FF] text-white hover:-translate-y-0.5 hover:bg-[#0052CC]"
        }`}
      >
        {isOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <MessageSquare className="h-5 w-5" />
        )}
        <span className="hidden text-[0.88rem] font-semibold tracking-[-0.01em] sm:inline">
          {isOpen ? "Tutup" : "Hubungi kami"}
        </span>
      </button>
    </div>
  );
};
