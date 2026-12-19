import React from "react";
import { Clock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";

const CONTACT_ITEMS = [
  {
    icon: MapPin,
    title: "Kantor Pusat",
    detail: "Jl. Trans Sulawesi No. 88, Kota Palu, Sulawesi Tengah 94111",
  },
  {
    icon: Phone,
    title: "WhatsApp Sales & Support",
    detail: "+62 821-9988-7766",
    note: "Respon Cepat (< 5 Menit)",
  },
  {
    icon: Mail,
    title: "Email Resmi",
    detail: "info@teratur.id / support@teratur.id",
  },
  {
    icon: Clock,
    title: "Jam Operasional Support",
    detail: "Senin - Minggu: 08:00 - 22:00 WITA",
  },
];

export const ContactInfoPanel: React.FC = () => {
  return (
    <div className="flex flex-col gap-3 lg:col-span-5">
      <div className="relative overflow-hidden rounded-[1.65rem] bg-[#030303] p-7 text-white sm:p-8">
        <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-15" />
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#006aff]/25 blur-[90px]" />

        <div className="relative">
          <span className="public-eyebrow text-[#84c163]">Kontak Resmi</span>
          <h2 className="public-h3 mt-3 text-white">Kantor &amp; Support</h2>

          <div className="mt-7 space-y-6">
            {CONTACT_ITEMS.map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.95rem] border border-white/10 bg-white/[0.05] text-[#84c163]">
                    <IconComp className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[0.8rem] font-semibold text-white">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-[0.8rem] leading-relaxed text-white/55">
                      {item.detail}
                    </span>
                    {item.note && (
                      <span className="mt-1 block text-[0.68rem] font-semibold text-[#84c163]">
                        {item.note}
                      </span>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 rounded-[1.4rem] border border-black/10 bg-white p-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.95rem] bg-[#006aff] text-white">
          <MessageSquare className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-display text-[0.9rem] font-semibold leading-snug text-[#030303]">
            Butuh Demo Langsung di Outlet Anda?
          </h3>
          <p className="mt-1 text-[0.74rem] leading-relaxed text-[#737373]">
            Tim kami dapat menjadwalkan kunjungan atau sesi Zoom online gratis.
          </p>
        </div>
      </div>
    </div>
  );
};
