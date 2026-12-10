import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../../router/routes";
import {
  MessageSquare,
  X,
  Minus,
  ChevronRight,
  ChevronLeft,
  Phone,
  BookOpen,
  Zap,
  Headphones,
} from "lucide-react";

interface TopicOption {
  id: string;
  label: string;
  icon: React.ElementType;
  waMessage: string;
}

const TOPICS: TopicOption[] = [
  {
    id: "subscribe",
    icon: Zap,
    label: "Ingin berlangganan atau perpanjang paket?",
    waMessage:
      "Halo tim Teratur.Id! Saya ingin berlangganan atau memperpanjang paket Teratur.Id.",
  },
  {
    id: "packages",
    icon: BookOpen,
    label: "Punya pertanyaan tentang paket atau harga?",
    waMessage:
      "Halo tim Teratur.Id! Saya ingin tahu lebih lanjut tentang paket dan harga yang tersedia.",
  },
  {
    id: "demo",
    icon: Phone,
    label: "Mau jadwalkan demo atau pelatihan staf?",
    waMessage:
      "Halo tim Teratur.Id! Saya ingin menjadwalkan sesi demo atau pelatihan untuk tim saya.",
  },
  {
    id: "support",
    icon: Headphones,
    label: "Ada masalah atau butuh bantuan teknis?",
    waMessage:
      "Halo tim Teratur.Id! Saya mengalami kendala dan membutuhkan bantuan teknis.",
  },
];

const WHATSAPP_NUMBER = "6282199887766"; // Nomor WhatsApp Teratur

const FloatingContactWidget: React.FC = () => {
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
      {/* Popup Card */}
      {isOpen && (
        <div
          className="w-[320px] sm:w-[350px] bg-white rounded-2xl shadow-[0_12px_48px_rgba(0,0,0,0.14)] border border-slate-200/80 overflow-hidden"
          style={{ animation: "floatIn 0.22s cubic-bezier(0.34,1.56,0.64,1) both" }}
        >
          {/* Header – Teratur brand */}
          <div
            className="px-5 py-4 flex items-center justify-between"
            style={{
              background: "linear-gradient(135deg, #5a9e3a 0%, #84C163 100%)",
            }}
          >
            <div className="flex items-center gap-2.5">
              {/* Logo / icon brand */}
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
              onClick={handleClose}
              aria-label="Tutup widget"
              className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors focus:outline-none"
            >
              <Minus className="w-3.5 h-3.5 text-white" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 min-h-[280px] flex flex-col">
            {!selectedTopic ? (
              /* Menu Utama */
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 leading-tight mb-1">
                  Halo!
                </h2>
                <p className="text-xs text-slate-500 leading-relaxed mb-5">
                  Terima kasih telah menghubungi{" "}
                  <span className="font-bold text-[#84C163]">Teratur.Id</span>.
                  Apa yang bisa kami bantu?
                </p>

                <div className="space-y-1">
                  {TOPICS.map((topic) => {
                    const IconComp = topic.icon;
                    return (
                      <button
                        key={topic.id}
                        onClick={() => setSelectedTopic(topic)}
                        className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-left hover:bg-[#84C163]/8 group transition-colors focus:outline-none border border-transparent hover:border-[#84C163]/20"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#84C163]/12 flex items-center justify-center shrink-0 group-hover:bg-[#84C163]/20 transition-colors">
                          <IconComp className="w-4 h-4 text-[#84C163]" />
                        </div>
                        <span className="flex-1 text-[13px] font-medium text-slate-700 leading-snug group-hover:text-slate-900">
                          {topic.label}
                        </span>
                        <ChevronRight className="w-4 h-4 text-slate-300 shrink-0 group-hover:text-[#84C163] group-hover:translate-x-0.5 transition-all" />
                      </button>
                    );
                  })}
                </div>

                {/* Quick link ke halaman bantuan */}
                <div className="mt-5 pt-4 border-t border-slate-100 text-center">
                  <Link
                    to={ROUTES.BANTUAN}
                    onClick={handleClose}
                    className="text-[11px] font-semibold text-slate-400 hover:text-[#84C163] transition-colors"
                  >
                    Lihat Pusat Bantuan & FAQ →
                  </Link>
                </div>
              </div>
            ) : (
              /* Sub-menu WhatsApp */
              <div className="flex-1 flex flex-col">
                <button
                  onClick={() => setSelectedTopic(null)}
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-slate-400 hover:text-slate-700 transition-colors mb-4 w-fit focus:outline-none"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Kembali
                </button>

                {/* Topik yang dipilih */}
                <div className="bg-[#84C163]/10 border border-[#84C163]/20 rounded-xl px-4 py-3 mb-5">
                  <p className="text-[12px] text-[#5a9e3a] font-semibold leading-snug">
                    {selectedTopic.label}
                  </p>
                </div>

                <p className="text-[13px] text-slate-500 leading-relaxed mb-5">
                  Chat langsung dengan tim kami melalui WhatsApp untuk respons
                  paling cepat — biasanya{" "}
                  <span className="font-bold text-slate-700">
                    {"< 5 menit"}
                  </span>
                  .
                </p>

                {/* Tombol WhatsApp */}
                <button
                  onClick={handleWhatsAppRedirect}
                  className="w-full flex items-center gap-3 px-4 py-3.5 bg-[#25D366] hover:bg-[#1ebe59] active:scale-[0.98] rounded-xl transition-all text-left focus:outline-none shadow-md shadow-[#25D366]/25"
                >
                  {/* WhatsApp SVG icon */}
                  <svg
                    className="w-5 h-5 text-white shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span className="text-white font-extrabold text-[13.5px] tracking-tight">
                    Chat via WhatsApp
                  </span>
                </button>

                {/* Alternatif: ke halaman kontak */}
                <Link
                  to={ROUTES.KONTAK}
                  onClick={handleClose}
                  className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-xl transition-all text-[13px] font-semibold text-slate-600 hover:text-slate-800 focus:outline-none"
                >
                  Kirim pesan via form kontak
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FAB Button */}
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

      {/* Keyframe Animation */}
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

export default FloatingContactWidget;
