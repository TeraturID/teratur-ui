import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

const DemoSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    notes: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulasi pengiriman data
    setTimeout(() => {
      setSubmitted(true);
    }, 600);
  };

  return (
    <section id="demo" className="py-20 bg-white relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#84C163]/5 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#337DBC]/5 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Contact info & value prop (Grid span 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <h2 className="text-[#84C163] text-xs font-bold uppercase tracking-wider mb-2">DAFTAR DEMO & KONTAK</h2>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-4">
                Mulai Transformasi Operasional Bisnis Anda Hari Ini
              </h3>
              <p className="text-base text-slate-600 leading-relaxed mb-6">
                Isi formulir untuk mendapatkan akses akun demo langsung atau jadwalkan sesi panduan personal bersama tim ahli kami. Kami siap membantu mengidentifikasi alur kerja terbaik untuk bisnis Anda.
              </p>
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-4">
              <div className="flex gap-4 p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#337DBC]/10 flex items-center justify-center shrink-0 text-[#337DBC]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm mb-0.5">Hubungi Kami</h4>
                  <span className="text-sm text-slate-500">+62 8xx-xxxx-xxxx</span>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#84C163]/10 flex items-center justify-center shrink-0 text-[#84C163]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm mb-0.5">Email Support</h4>
                  <span className="text-sm text-slate-500">info@teratur.id</span>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 text-slate-500">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm mb-0.5">Kantor Pusat</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    Palu, Sulawesi Tengah
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative note */}
            <p className="text-xs text-slate-400">
              Tim sales kami berkomitmen membalas pesan Anda dalam kurun waktu kurang dari 24 jam kerja.
            </p>
          </div>

          {/* Right Column: Demo Form Card (Grid span 7) */}
          <div id="contact" className="lg:col-span-7">
            <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-xl shadow-slate-100/50 relative">
              
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#84C163]/10 text-[#84C163] flex items-center justify-center mx-auto mb-2 animate-bounce">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-950">Terima Kasih!</h4>
                  <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                    Pendaftaran demo berhasil dikirim. Link akses demo gratis telah dikirim ke email Anda, dan perwakilan kami akan segera menghubungi Anda melalui WhatsApp.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm text-[#337DBC] font-semibold hover:underline"
                  >
                    Kirim pendaftaran lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h4 className="text-lg font-bold text-slate-900">Formulir Pengajuan Akun Demo</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Nama Lengkap</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#84C163]/20 focus:border-[#84C163] transition-all"
                        placeholder="Budi Santoso"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Email Bisnis</label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#84C163]/20 focus:border-[#84C163] transition-all"
                        placeholder="budi@namatoko.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">No. WhatsApp</label>
                      <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#84C163]/20 focus:border-[#84C163] transition-all"
                        placeholder="08123456789"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Nama Bisnis</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#84C163]/20 focus:border-[#84C163] transition-all"
                        placeholder="Toko Jaya Sentosa"
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Catatan Khusus (Opsional)</label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#84C163]/20 focus:border-[#84C163] transition-all resize-none"
                        placeholder="Ceritakan sedikit kendala operasional bisnis Anda..."
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#84C163] hover:bg-[#72ad52] text-white font-semibold py-4 text-sm transition-all duration-200 shadow-md shadow-[#84C163]/10"
                  >
                    Kirim Pengajuan Demo <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DemoSection;
