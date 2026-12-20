import React, { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { ContactSuccessState } from "./ContactSuccessState";

const INPUT_CLASS =
  "w-full rounded-[0.9rem] border border-[#0A0A0A]/10 bg-[#F6F6F6] px-4 py-3.5 text-[0.86rem] text-[#0A0A0A] outline-none transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-[#A3A3A3] focus:border-[#0066FF] focus:bg-white focus:ring-4 focus:ring-[#0066FF]/10";
const LABEL_CLASS =
  "mb-1.5 block text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-[#525252]";

export const ContactForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const resetTimer = useRef<number | null>(null);
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    whatsapp: "",
    pesan: "",
  });

  useEffect(
    () => () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    },
    [],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama || !formData.email) return;
    setSubmitted(true);
    toast.success(
      "Pesan Anda sudah diterima. Tim Teratur.Id akan menghubungi Anda.",
    );
    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => {
      setSubmitted(false);
      setFormData({ nama: "", email: "", whatsapp: "", pesan: "" });
    }, 4000);
  };

  return (
    <div className="rounded-[1.65rem] border border-[#0A0A0A]/10 bg-white p-6 sm:p-8 lg:col-span-7 lg:p-10">
      <span className="public-eyebrow text-[#0066FF]">Kirim Pesan</span>
      <h2 className="public-h3 mt-3">Kirim Pesan ke Kami</h2>
      <p className="mt-2 text-[0.86rem] leading-relaxed text-[#525252]">
        Isi form di bawah ini dan konsultan kami akan menghubungi Anda segera.
      </p>

      <div className="mt-7">
        {submitted ? (
          <ContactSuccessState />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
              className="btn-site btn-site-primary btn-site-lg w-full"
            >
              Kirim Pesan Sekarang
              <Send className="h-4 w-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
