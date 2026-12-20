import React from "react";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import type { TopicOption } from "@/features/public/data/contactTopics";

interface FloatingContactWhatsAppProps {
  selectedTopic: TopicOption;
  onBack: () => void;
  onWhatsAppRedirect: () => void;
  onClose: () => void;
}

export const FloatingContactWhatsApp: React.FC<
  FloatingContactWhatsAppProps
> = ({ selectedTopic, onBack, onWhatsAppRedirect, onClose }) => {
  return (
    <div className="flex flex-1 flex-col">
      <button
        onClick={onBack}
        className="mb-4 inline-flex w-fit items-center gap-1 rounded-sm text-[0.78rem] font-semibold text-[#0A0A0A]/40 transition-colors hover:text-[#0A0A0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2"
      >
        <ChevronLeft className="h-4 w-4" />
        Kembali
      </button>

      <div className="mb-5 rounded-xl border border-[#0066FF]/15 bg-[#0066FF]/[0.06] px-4 py-3">
        <p className="text-[0.74rem] font-semibold leading-snug text-[#0052CC]">
          {selectedTopic.label}
        </p>
      </div>

      <p className="mb-5 text-[0.8rem] leading-relaxed text-[#525252]">
        Chat langsung dengan tim kami melalui WhatsApp untuk respons paling
        cepat — biasanya{" "}
        <span className="font-semibold text-[#0A0A0A]">{"< 5 menit"}</span>.
      </p>

      <button
        onClick={onWhatsAppRedirect}
        className="group flex w-full items-center gap-3 rounded-xl bg-[#48C92B] px-4 py-3.5 text-left shadow-[0_12px_28px_rgba(72, 201, 43,0.25)] transition-[background-color,transform] hover:bg-[#1D7F0E] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2"
      >
        <svg
          className="h-5 w-5 shrink-0 text-[#0A0A0A] transition-colors group-hover:text-white"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span className="text-[0.84rem] font-semibold tracking-[-0.01em] text-[#0A0A0A] transition-colors group-hover:text-white">
          Chat via WhatsApp
        </span>
      </button>

      <Link
        to={ROUTES.KONTAK}
        onClick={onClose}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#0A0A0A]/10 bg-[#F6F6F6] px-4 py-3 text-[0.78rem] font-semibold text-[#262626] transition-colors hover:border-[#0A0A0A]/20 hover:bg-white hover:text-[#0A0A0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2"
      >
        Kirim pesan via form kontak
      </Link>
    </div>
  );
};
