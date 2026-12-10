import React, { useState, useEffect } from "react";
import { UsersLayout } from "../../layouts";
import { Seo } from "../../components";
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle2, Clock, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../router/routes";
import { toast } from "sonner";
import AOS from "aos";
import "aos/dist/aos.css";

const KontakPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ nama: "", email: "", whatsapp: "", pesan: "" });

  useEffect(() => {
    AOS.init({
      duration: 500,
      once: true,
      easing: "ease-out-cubic",
      offset: 20,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama || !formData.email) return;
    setSubmitted(true);
    toast.success("Pesan Anda sudah diterima. Tim Teratur.Id akan menghubungi Anda.");
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ nama: "", email: "", whatsapp: "", pesan: "" });
    }, 4000);
  };

  return (
    <UsersLayout>
      <Seo
        title="Kontak & Konsultasi Bisnis"
        description="Hubungi tim Teratur.Id untuk konsultasi POS, demo produk, dan pertanyaan seputar manajemen stok serta laporan keuangan bisnis Anda."
        path={ROUTES.KONTAK}
      />
      <div className="pt-2 sm:pt-4 pb-20 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

          {/* Breadcrumb Nav */}
          <nav
            className="flex items-center gap-2 text-xs font-semibold text-slate-500 max-w-6xl mx-auto"
            aria-label="Breadcrumb"
          >
            <Link
              to={ROUTES.LANDING}
              className="hover:text-[#84C163] transition-colors"
            >
              Beranda
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-800">Kontak & Konsultasi</span>
          </nav>

          {/* Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto" data-aos="fade-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#84C163]/15 text-[#84C163] border border-[#84C163]/30 text-xs font-extrabold uppercase tracking-wider">
              💬 Layanan Pelanggan TERATUR
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Ada Pertanyaan? Tim Kami Siap Membantu
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Tim support &amp; konsultan bisnis kami siap merespons pertanyaan Anda dalam hitungan menit.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" data-aos="fade-up">
            
            {/* Info Kontak & Kantor */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                <h3 className="text-2xl font-extrabold text-slate-900">Kantor &amp; Support</h3>
                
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
                      <h4 className="text-sm font-bold text-slate-900">WhatsApp Sales &amp; Support</h4>
                      <p className="text-sm text-slate-500 mt-0.5">+62 821-9988-7766</p>
                      <span className="text-[11px] text-[#84C163] font-bold">Respon Cepat (&lt; 5 Menit)</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Email Resmi</h4>
                      <p className="text-sm text-slate-500 mt-0.5">info@teratur.id / support@teratur.id</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Jam Operasional Support</h4>
                      <p className="text-sm text-slate-500 mt-0.5">Senin - Minggu: 08:00 - 22:00 WITA</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Box Bantuan Cepat WhatsApp */}
              <div className="bg-[#84C163]/15 border border-[#84C163]/30 rounded-3xl p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#84C163] text-white flex items-center justify-center shrink-0 font-black">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-900">Butuh Demo Langsung di Outlet Anda?</h4>
                  <p className="text-xs text-slate-600 mt-0.5">Tim kami dapat menjadwalkan kunjungan atau sesi Zoom online gratis.</p>
                </div>
              </div>
            </div>

            {/* Form Kontak */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-lg">
              <h3 className="text-2xl font-extrabold text-slate-900 mb-2">Kirim Pesan ke Kami</h3>
              <p className="text-sm text-slate-500 mb-8">Isi form di bawah ini dan konsultan kami akan menghubungi Anda segera.</p>

              {submitted ? (
                <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#84C163] mx-auto" />
                  <h4 className="text-lg font-black text-emerald-900">Pesan Terkirim!</h4>
                  <p className="text-xs text-emerald-700">
                    Terima kasih telah menghubungi TERATUR. Tim konsultan kami akan membalas via Email / WhatsApp dalam waktu maksimal 30 menit.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">Nama Lengkap</label>
                      <input
                        type="text"
                        required
                        placeholder="Contoh: Budi Santoso"
                        value={formData.nama}
                        onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-[#84C163] focus:bg-white transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">Nomor WhatsApp</label>
                      <input
                        type="text"
                        placeholder="0812xxxxxxx"
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-[#84C163] focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">Alamat Email</label>
                    <input
                      type="email"
                      required
                      placeholder="budi@outletkopi.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-[#84C163] focus:bg-white transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">Pesan / Jenis Usaha Anda</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Ceritakan tentang jenis bisnis Anda (misal: Coffee shop 2 cabang) dan kebutuhan aplikasi Anda..."
                      value={formData.pesan}
                      onChange={(e) => setFormData({ ...formData, pesan: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-[#84C163] focus:bg-white transition"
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

          </div>
        </div>
      </div>
    </UsersLayout>
  );
};

export default KontakPage;
