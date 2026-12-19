import React from "react";
import { CheckCircle2 } from "lucide-react";

export const ContactSuccessState: React.FC = () => {
  return (
    <div className="rounded-[1.4rem] border border-[#84c163]/25 bg-[#f2f8ed] p-8 text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#5f9c42] shadow-sm">
        <CheckCircle2 className="h-8 w-8" />
      </span>
      <h4 className="public-h4 mt-5 text-[1.35rem] text-[#1d3a12]">
        Pesan Terkirim!
      </h4>
      <p className="mx-auto mt-2 max-w-md text-[0.82rem] leading-relaxed text-[#48763a]">
        Terima kasih telah menghubungi TERATUR. Tim konsultan kami akan membalas
        via Email / WhatsApp dalam waktu maksimal 30 menit.
      </p>
    </div>
  );
};
