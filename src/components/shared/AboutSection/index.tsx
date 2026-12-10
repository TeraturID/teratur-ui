import React from "react";
import { Check } from "lucide-react";

const AboutSection: React.FC = () => {
  const points = [
    {
      title: "Misi Keteraturan",
      desc: "Menghadirkan keteraturan alur kerja operasional demi menghilangkan kerancuan data keuangan maupun inventaris."
    },
    {
      title: "Efisiensi Optimal",
      desc: "Mengurangi pekerjaan manual yang memakan waktu sehingga Anda bisa fokus pada strategi ekspansi bisnis."
    },
    {
      title: "Skalabilitas & Pertumbuhan",
      desc: "Platform yang siap mendukung bisnis Anda berkembang dari satu toko kecil hingga memiliki banyak cabang."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          
          {/* Left: Elegant Visuals / Info Cards */}
          <div className="relative">
            {/* Background design elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-[#84C163]/10 blur-2xl"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-[#337DBC]/10 blur-2xl"></div>

            <div className="relative rounded-3xl border border-slate-100 bg-slate-50/50 p-8 shadow-xl backdrop-blur-sm">
              <div className="space-y-6">
                <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#84C163]/10 flex items-center justify-center shrink-0 text-[#84C163] font-bold">1</div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Struktur Bisnis Teratur</h4>
                    <p className="text-sm text-slate-500">Merapikan pencatatan barang, kategori, hingga transaksi harian.</p>
                  </div>
                </div>

                <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#337DBC]/10 flex items-center justify-center shrink-0 text-[#337DBC] font-bold">2</div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Keputusan Berbasis Data</h4>
                    <p className="text-sm text-slate-500">Analisis grafis penjualan membantu menentukan produk paling laris.</p>
                  </div>
                </div>

                <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#63B7B0]/10 flex items-center justify-center shrink-0 text-[#63B7B0] font-bold">3</div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Hemat Waktu & Tenaga</h4>
                    <p className="text-sm text-slate-500">Staf kasir bekerja lebih cepat, rekonsiliasi kas harian otomatis selesai.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Text & Details */}
          <div className="space-y-6">
            <div>
              <h2 className="text-[#337DBC] text-xs font-bold uppercase tracking-wider mb-2">TENTANG TERATUR</h2>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3">
                Mengapa Memilih TERATUR untuk Menunjang Bisnis Anda?
              </h3>
              <p className="text-base text-slate-600 leading-relaxed">
                TERATUR lahir dari pemikiran sederhana: bisnis yang sukses selalu diawali dari pengelolaan yang **teratur**. Kami mengintegrasikan Point of Sales dengan kontrol inventaris cerdas demi memberikan visibilitas penuh atas operasional bisnis Anda.
              </p>
            </div>

            <div className="space-y-5">
              {points.map((point, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#84C163]/20 flex items-center justify-center shrink-0 text-[#84C163] mt-1">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-950 text-base mb-1">{point.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
