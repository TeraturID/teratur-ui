import React from "react";
import { CheckCircle2 } from "lucide-react";

export const ContactSuccessState: React.FC = () => {
  return (
    <div className="rounded-[1.4rem] border border-[#48C92B]/25 bg-[#ECFAE9] p-8 text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#1D7F0E] shadow-sm">
        <CheckCircle2 className="h-8 w-8" />
      </span>
      <h4 className="public-h4 mt-5 text-[1.35rem] text-[#0A0A0A]">
        Pesan Terkirim!
      </h4>
      <p className="mx-auto mt-2 max-w-md text-[0.82rem] leading-relaxed text-[#1D7F0E]">
        Terima kasih telah menghubungi TERATUR. Tim konsultan kami akan membalas
        via Email / WhatsApp dalam waktu maksimal 30 menit.
      </p>
    </div>
  );
};
