import React from "react";
import { Clock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";

export const ContactInfoPanel: React.FC = () => {
  return (
    <div className="lg:col-span-5 space-y-6">
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-2xl font-extrabold text-slate-900">
          Kantor &amp; Support
        </h3>

        <div className="space-y-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#84C163]/15 text-[#84C163] flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Kantor Pusat</h4>
              <p className="text-sm text-slate-500 leading-relaxed mt-0.5">
                Jl. Trans Sulawesi No. 88, Kota Palu, Sulawesi Tengah 94111
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#84C163] flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">
                WhatsApp Sales &amp; Support
              </h4>
              <p className="text-sm text-slate-500 mt-0.5">+62 821-9988-7766</p>
              <span className="text-[11px] text-[#84C163] font-bold">
                Respon Cepat (&lt; 5 Menit)
              </span>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Email Resmi</h4>
              <p className="text-sm text-slate-500 mt-0.5">
                info@teratur.id / support@teratur.id
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">
                Jam Operasional Support
              </h4>
              <p className="text-sm text-slate-500 mt-0.5">
                Senin - Minggu: 08:00 - 22:00 WITA
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#84C163]/15 border border-[#84C163]/30 rounded-3xl p-6 flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-[#84C163] text-white flex items-center justify-center shrink-0 font-black">
          <MessageSquare className="w-6 h-6" />
        </div>
        <div>
          <h4 className="text-sm font-extrabold text-slate-900">
            Butuh Demo Langsung di Outlet Anda?
          </h4>
          <p className="text-xs text-slate-600 mt-0.5">
            Tim kami dapat menjadwalkan kunjungan atau sesi Zoom online gratis.
          </p>
        </div>
      </div>
    </div>
  );
};
