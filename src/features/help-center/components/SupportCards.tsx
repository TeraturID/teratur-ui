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
        href="https://wa.me/6281234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-white p-5 rounded-2xl border border-[#E9EDF3] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-[translate,box-shadow,border-color] duration-300 ease-out flex items-start gap-4 group"
      >
        <div className="p-3 bg-[#E8F5E9] text-[#2E7D32] rounded-2xl group-hover:scale-105 transition-transform duration-200">
          <PhoneCall className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-sm font-extrabold text-[#1E293B] group-hover:text-[#2E7D32] flex items-center gap-1 transition-colors duration-200">
            Live Chat WhatsApp{" "}
            <ExternalLink className="w-3 h-3 text-[#94A3B8]" />
          </h3>
          <p className="text-xs text-[#64748B] mt-0.5">
            Respon cepat CS kami (08:00 - 22:00 WIB)
          </p>
        </div>
      </a>

      <button
        onClick={onOpenTicket}
        className="bg-white p-5 rounded-2xl border border-[#E9EDF3] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-[translate,box-shadow,border-color] duration-300 ease-out flex items-start gap-4 text-left group"
      >
        <div className="p-3 bg-[#EFF6FF] text-[#337DBC] rounded-2xl group-hover:scale-105 transition-transform duration-200">
          <MessageSquare className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-sm font-extrabold text-[#1E293B] group-hover:text-[#337DBC] transition-colors duration-200">
            Kirim Tiket Bantuan
          </h3>
          <p className="text-xs text-[#64748B] mt-0.5">
            Ajukan kendala teknis & respon via email
          </p>
        </div>
      </button>

      <a
        href="mailto:support@teratur.id"
        className="bg-white p-5 rounded-2xl border border-[#E9EDF3] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-[translate,box-shadow,border-color] duration-300 ease-out flex items-start gap-4 group"
      >
        <div className="p-3 bg-[#FFF7ED] text-[#EA580C] rounded-2xl group-hover:scale-105 transition-transform duration-200">
          <Mail className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-sm font-extrabold text-[#1E293B] group-hover:text-[#EA580C] flex items-center gap-1 transition-colors duration-200">
            Email Support TERATUR{" "}
            <ExternalLink className="w-3 h-3 text-[#94A3B8]" />
          </h3>
          <p className="text-xs text-[#64748B] mt-0.5">support@teratur.id</p>
        </div>
      </a>
    </div>
  );
};
