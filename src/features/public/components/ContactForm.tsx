import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { toast } from "sonner";

const INPUT_CLASS =
  "w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-[#84C163] focus:bg-white transition";
const LABEL_CLASS =
  "block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide";

export const ContactForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    whatsapp: "",
    pesan: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama || !formData.email) return;
    setSubmitted(true);
    toast.success(
      "Pesan Anda sudah diterima. Tim Teratur.Id akan menghubungi Anda."
    );
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ nama: "", email: "", whatsapp: "", pesan: "" });
    }, 4000);
  };

  return (
    <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-lg">
      <h3 className="text-2xl font-extrabold text-slate-900 mb-2">
        Kirim Pesan ke Kami
      </h3>
      <p className="text-sm text-slate-500 mb-8">
        Isi form di bawah ini dan konsultan kami akan menghubungi Anda segera.
      </p>

      {submitted ? (
        <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-[#84C163] mx-auto" />
          <h4 className="text-lg font-black text-emerald-900">
            Pesan Terkirim!
          </h4>
          <p className="text-xs text-emerald-700">
            Terima kasih telah menghubungi TERATUR. Tim konsultan kami akan
            membalas via Email / WhatsApp dalam waktu maksimal 30 menit.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className={LABEL_CLASS}>Nama Lengkap</label>
              <input
                type="text"
                required
                placeholder="Contoh: Budi Santoso"
                value={formData.nama}
                onChange={(e) =>
                  setFormData({ ...formData, nama: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>Nomor WhatsApp</label>
              <input
                type="text"
                placeholder="0812xxxxxxx"
                value={formData.whatsapp}
                onChange={(e) =>
                  setFormData({ ...formData, whatsapp: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div>
            <label className={LABEL_CLASS}>Alamat Email</label>
            <input
              type="email"
              required
              placeholder="budi@outletkopi.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label className={LABEL_CLASS}>
              Pesan / Jenis Usaha Anda
            </label>
            <textarea
              rows={4}
              required
              placeholder="Ceritakan tentang jenis bisnis Anda (misal: Coffee shop 2 cabang) dan kebutuhan aplikasi Anda..."
              value={formData.pesan}
              onChange={(e) =>
                setFormData({ ...formData, pesan: e.target.value })
              }
              className={INPUT_CLASS}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#84C163] hover:bg-[#72ad52] text-white font-extrabold text-sm py-4 px-6 rounded-xl transition shadow-md shadow-[#84C163]/25 flex items-center justify-center gap-2"
          >
            Kirim Pesan Sekarang <Send className="w-4 h-4" />
          </button>
        </form>
      )}
    </div>
  );
};
