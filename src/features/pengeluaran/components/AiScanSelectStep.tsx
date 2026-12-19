import React from "react";
import { Camera, ShieldCheck, Sparkles, Upload } from "lucide-react";
import { DUMMY_PRESETS } from "@/features/pengeluaran/data/presets";
import { rupiah } from "@/features/pengeluaran/data/constants";
import type { DummyReceiptPreset } from "@/features/pengeluaran/types";

interface AiScanSelectStepProps {
  onTrigger: (preset: DummyReceiptPreset) => void;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const AiScanSelectStep: React.FC<AiScanSelectStepProps> = ({
  onTrigger,
  onFileUpload,
}) => {
  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-[#EFF6FF] to-[#EEF2FF] border border-[#BFDBFE] p-4 rounded-xl text-[#1E3A8A]">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="w-5 h-5 text-[#3B82F6] shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs sm:text-sm font-extrabold text-[#1E3A8A]">
              Alur Kerja Human-in-the-Loop (Mencegah Kesalahan Baca AI)
            </h4>
            <p className="text-xs text-[#3B82F6] mt-0.5 leading-relaxed">
              1. <b>Foto struk diunggah</b> → AI mengekstrak data sementara →{" "}
              <b>Form web terisi otomatis (auto-fill)</b>.
              <br />
              2. <b>Kasir/Pemilik toko memverifikasi angka di layar</b> sebelum
              menekan tombol <b>"Simpan Pengeluaran"</b>.
            </p>
          </div>
        </div>
      </div>

      <div className="border-2 border-dashed border-[#CBD5E1] hover:border-[#4F46E5] bg-[#F8FAFC] rounded-2xl p-6 text-center transition cursor-pointer relative group">
        <input
          type="file"
          accept="image/*"
          onChange={onFileUpload}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-2xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center group-hover:scale-110 transition">
            <Camera className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs sm:text-sm font-bold text-[#1E293B]">
              Unggah Foto Struk Belanja / Nota Fisik
            </p>
            <p className="text-[11px] text-[#64748B] mt-0.5">
              Klik atau seret file gambar JPG, PNG (Maks 5MB)
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#4F46E5] bg-white border border-[#C7D2FE] px-3 py-1 rounded-full shadow-xs">
            <Upload className="w-3.5 h-3.5" /> Pilih Berkas Gambar
          </span>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-extrabold text-[#475569] uppercase tracking-wide flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Atau Coba Preset Contoh Struk Demo (Siap Pakai):
          </p>
          <span className="text-[10px] text-[#94A3B8]">
            Klik salah satu untuk simulasi OCR
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {DUMMY_PRESETS.map((preset) => (
            <div
              key={preset.id}
              onClick={() => onTrigger(preset)}
              className="p-3 rounded-xl border border-[#E2E8F0] hover:border-[#4F46E5] hover:bg-[#F5F3FF] transition cursor-pointer flex flex-col justify-between text-left group bg-white shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-[#6D28D9] bg-[#F5F3FF] px-2 py-0.5 rounded">
                    {preset.category}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                    {preset.confidence}% Akurasi
                  </span>
                </div>
                <p className="text-xs font-bold text-[#1E293B] group-hover:text-[#4F46E5] transition mt-2">
                  {preset.title}
                </p>
                <p className="text-[10px] text-[#64748B] mt-0.5">
                  {preset.merchant}
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-black text-[#DC2626]">
                  {rupiah(preset.totalHarga)}
                </span>
                <span className="text-[10px] text-[#4F46E5] font-bold group-hover:translate-x-1 transition">
                  Scan &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
