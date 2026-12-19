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
    <div className="flex-1 flex flex-col">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1 text-[13px] font-semibold text-slate-400 hover:text-slate-700 transition-colors mb-4 w-fit focus:outline-none"
      >
        <ChevronLeft className="w-4 h-4" />
        Kembali
      </button>

      <div className="bg-[#84C163]/10 border border-[#84C163]/20 rounded-xl px-4 py-3 mb-5">
        <p className="text-[12px] text-[#5a9e3a] font-semibold leading-snug">
          {selectedTopic.label}
        </p>
      </div>

      <p className="text-[13px] text-slate-500 leading-relaxed mb-5">
        Chat langsung dengan tim kami melalui WhatsApp untuk respons paling cepat
        — biasanya{" "}
        <span className="font-bold text-slate-700">{"< 5 menit"}</span>.
      </p>

      <button
        onClick={onWhatsAppRedirect}
        className="w-full flex items-center gap-3 px-4 py-3.5 bg-[#25D366] hover:bg-[#1ebe59] active:scale-[0.98] rounded-xl transition-all text-left focus:outline-none shadow-md shadow-[#25D366]/25"
      >
        <svg
          className="w-5 h-5 text-white shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
          />
        </svg>
        <span className="text-white font-extrabold text-[13.5px] tracking-tight">
          Chat via WhatsApp
        </span>
      </button>

      <Link
        to={ROUTES.KONTAK}
        onClick={onClose}
        className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-xl transition-all text-[13px] font-semibold text-slate-600 hover:text-slate-800 focus:outline-none"
      >
        Kirim pesan via form kontak
      </Link>
    </div>
  );
};
