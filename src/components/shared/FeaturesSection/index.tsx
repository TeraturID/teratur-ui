import React from "react";
import { 
  ShoppingCart, 
  Package, 
  BarChart3, 
  Users, 
  Zap, 
  ShieldCheck 
} from "lucide-react";

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: <ShoppingCart className="w-6 h-6 text-[#337DBC]" />,
      title: "Point of Sale (Kasir Pintar)",
      description: "Proses transaksi cepat dan mudah. Mendukung berbagai metode pembayaran serta pencatatan otomatis uang masuk.",
      bg: "bg-[#337DBC]/5",
      border: "hover:border-[#337DBC]/30"
    },
    {
      icon: <Package className="w-6 h-6 text-[#84C163]" />,
      title: "Manajemen Inventaris",
      description: "Pantau stok produk secara real-time. Dapatkan peringatan otomatis ketika persediaan barang mulai menipis.",
      bg: "bg-[#84C163]/5",
      border: "hover:border-[#84C163]/30"
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-[#63B7B0]" />,
      title: "Laporan & Analisis",
      description: "Visualisasi laporan penjualan, stok, dan keuntungan harian hingga bulanan secara otomatis tanpa ribet.",
      bg: "bg-[#63B7B0]/5",
      border: "hover:border-[#63B7B0]/30"
    },
    {
      icon: <Users className="w-6 h-6 text-slate-700" />,
      title: "Manajemen Hak Akses",
      description: "Kelola peran staf kasir, admin gudang, hingga pemilik toko dengan hak akses fitur yang teratur dan aman.",
      bg: "bg-slate-100",
      border: "hover:border-slate-350"
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-500" />,
      title: "Performa Cepat & Responsif",
      description: "Aplikasi ringan dan cepat diakses melalui perangkat apa pun—ponsel, tablet, maupun komputer.",
      bg: "bg-amber-50",
      border: "hover:border-amber-200"
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      title: "Keamanan Data Terjamin",
      description: "Seluruh data operasional bisnis Anda terenkripsi dengan aman dan dicadangkan secara berkala.",
      bg: "bg-emerald-50",
      border: "hover:border-emerald-200"
    }
  ];

  return (
    <section id="features" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 rounded-full bg-[#337DBC]/5 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#84C163]/5 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-[#84C163] text-xs font-bold uppercase tracking-wider mb-2">FITUR UNGGULAN</h2>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3">
            Semua yang Anda Butuhkan untuk Operasional Bisnis yang Lebih Teratur
          </p>
          <p className="text-base text-slate-600">
            TERATUR menyediakan ekosistem terpadu untuk memudahkan pengelolaan operasional harian Anda tanpa batas hambatan.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`p-8 bg-white rounded-2xl border border-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${feature.border}`}
            >
              <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-6`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-950 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
