import React from "react";
import {
  ExternalLink,
  Mail,
  MessageSquare,
  PhoneCall,
} from "lucide-react";

interface SupportCardsProps {
  onOpenTicket: () => void;
}

export const SupportCards: React.FC<SupportCardsProps> = ({
  onOpenTicket,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <a
        href="https://wa.me/6282199887766"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-white p-5 rounded-2xl border border-[#E2E2E2] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-[translate,box-shadow,border-color] duration-300 ease-out flex items-start gap-4 group"
      >
        <div className="p-3 bg-[#ECFAE9] text-[#1D7F0E] rounded-2xl group-hover:scale-105 transition-transform duration-200">
          <PhoneCall className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-sm font-extrabold text-[#0A0A0A] group-hover:text-[#1D7F0E] flex items-center gap-1 transition-colors duration-200">
            Live Chat WhatsApp{" "}
            <ExternalLink className="w-3 h-3 text-[#525252]" />
          </h3>
          <p className="text-xs text-[#525252] mt-0.5">
            Respon cepat CS kami (08:00 - 22:00 WIB)
          </p>
        </div>
      </a>

      <button
        onClick={onOpenTicket}
        className="bg-white p-5 rounded-2xl border border-[#E2E2E2] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-[translate,box-shadow,border-color] duration-300 ease-out flex items-start gap-4 text-left group"
      >
        <div className="p-3 bg-[#EBF3FF] text-[#0066FF] rounded-2xl group-hover:scale-105 transition-transform duration-200">
          <MessageSquare className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-sm font-extrabold text-[#0A0A0A] group-hover:text-[#0066FF] transition-colors duration-200">
            Kirim Tiket Bantuan
          </h3>
          <p className="text-xs text-[#525252] mt-0.5">
            Ajukan kendala teknis & respon via email
          </p>
        </div>
      </button>

      <a
        href="mailto:support@teratur.id"
        className="bg-white p-5 rounded-2xl border border-[#E2E2E2] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-[translate,box-shadow,border-color] duration-300 ease-out flex items-start gap-4 group"
      >
        <div className="p-3 bg-[#FFF7ED] text-[#EA580C] rounded-2xl group-hover:scale-105 transition-transform duration-200">
          <Mail className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-sm font-extrabold text-[#0A0A0A] group-hover:text-[#EA580C] flex items-center gap-1 transition-colors duration-200">
            Email Support TERATUR{" "}
            <ExternalLink className="w-3 h-3 text-[#525252]" />
          </h3>
          <p className="text-xs text-[#525252] mt-0.5">support@teratur.id</p>
        </div>
      </a>
    </div>
  );
};
