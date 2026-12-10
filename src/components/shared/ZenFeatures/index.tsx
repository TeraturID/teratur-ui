import React, { useEffect, useRef, useState } from "react";
import {
  Monitor,
  ShoppingBag,
  Boxes,
  BarChart3,
  Sparkles,
} from "lucide-react";

interface Feature {
  key: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  screenshot: React.ReactNode;
}

const features: Feature[] = [
  {
    key: "pos",
    title: "Kasir POS Cepat & Intuitif",
    description:
      "Proses ribuan transaksi per hari tanpa hambatan. Antarmuka kasir kami dirancang untuk kecepatan — tap, proses, selesai. Mendukung QRIS, transfer, dan tunai.",
    icon: <Monitor className="w-5 h-5" />,
    screenshot: (
      <div className="w-full h-full bg-gradient-to-br from-[#EFF6FF] to-[#F0FDFA] rounded-2xl border border-blue-100 p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-bold text-slate-700">Kasir Aktif — Dewi R.</span>
          </div>
          <span className="text-[10px] text-slate-400">15:42</span>
        </div>
        <div className="grid grid-cols-3 gap-2 flex-1">
          {[
            { name: "Es Kopi Susu", price: "Rp 22.000", emoji: "☕" },
            { name: "Matcha Latte", price: "Rp 25.000", emoji: "🍵" },
            { name: "Croissant", price: "Rp 28.000", emoji: "🥐" },
            { name: "Waffle Ice", price: "Rp 41.000", emoji: "🧇" },
            { name: "Caramel Macro", price: "Rp 32.000", emoji: "🧋" },
            { name: "Vanilla Latte", price: "Rp 28.000", emoji: "☕" },
          ].map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-xl p-3 border border-slate-100 flex flex-col items-center justify-center gap-1 hover:border-blue-300 transition-colors cursor-pointer"
            >
              <span className="text-2xl">{item.emoji}</span>
              <span className="text-[9px] font-bold text-slate-700 text-center leading-tight">{item.name}</span>
              <span className="text-[9px] font-black text-emerald-600">{item.price}</span>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-3 flex items-center justify-between">
          <div>
            <div className="text-[10px] text-slate-400">Total Transaksi</div>
            <div className="text-lg font-black text-slate-800">Rp 95.700</div>
          </div>
          <button className="bg-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-lg">
            Bayar
          </button>
        </div>
      </div>
    ),
  },
  {
    key: "dashboard",
    title: "Dashboard Analitik Real-Time",
    description:
      "Pantau bisnis Anda dari mana saja. Grafik penjualan, laporan keuntungan, dan insight mendalam tersedia langsung di ujung jari Anda — diperbarui setiap detik.",
    icon: <BarChart3 className="w-5 h-5" />,
    screenshot: (
      <div className="w-full h-full bg-gradient-to-br from-[#F5F3FF] to-[#EFF6FF] rounded-2xl border border-purple-100 p-6 flex flex-col gap-4">
        <div className="text-sm font-bold text-slate-700">Dashboard Analitik</div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Omset", value: "Rp 12,4 Jt", change: "+24%", color: "#00b4d8" },
            { label: "Transaksi", value: "147", change: "+18%", color: "#80c05e" },
            { label: "Pelanggan", value: "32", change: "+9%", color: "#a78bfa" },
            { label: "Item Terjual", value: "468", change: "+31%", color: "#fbbf24" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl p-3 border border-white/50">
              <div className="flex justify-between items-start">
                <span className="text-[10px] text-slate-400">{s.label}</span>
                <span className="text-[9px] font-bold" style={{ color: s.color }}>{s.change}</span>
              </div>
              <div className="text-base font-black text-slate-800 mt-1">{s.value}</div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-xl border border-white/50 p-3 flex-1">
          <div className="text-[10px] font-bold text-slate-600 mb-2">Grafik Penjualan 7 Hari</div>
          <div className="flex items-end gap-1 h-16">
            {[35, 55, 48, 72, 91, 85, 68].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm"
                style={{
                  height: `${(h / 91) * 100}%`,
                  background: i === 4 ? "linear-gradient(180deg, #00b4d8, #0090aa)" : "#E2E8F0",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    key: "inventory",
    title: "Manajemen Stok Otomatis",
    description:
      "Tidak perlu hitung stok manual lagi. TERATUR memantau setiap bahan dan produk secara real-time, dan memberi peringatan sebelum stok habis dengan sistem Re-Order Point cerdas.",
    icon: <Boxes className="w-5 h-5" />,
    screenshot: (
      <div className="w-full h-full bg-gradient-to-br from-[#F0FDF4] to-[#ECFDF5] rounded-2xl border border-emerald-100 p-6 flex flex-col gap-3">
        <div className="text-sm font-bold text-slate-700">Manajemen Stok</div>
        {[
          { name: "Susu UHT Full Cream", sisa: 8, maks: 50, status: "Kritis", color: "red" },
          { name: "Biji Kopi Arabika", sisa: 23, maks: 40, status: "Aman", color: "green" },
          { name: "Sedotan Bio-Plastic", sisa: 40, maks: 300, status: "Menipis", color: "amber" },
          { name: "Gula Aren Premium", sisa: 18, maks: 30, status: "Aman", color: "green" },
        ].map((item) => {
          const pct = (item.sisa / item.maks) * 100;
          const barColor = item.color === "red" ? "#ef4444" : item.color === "green" ? "#22c55e" : "#f59e0b";
          const badgeStyle =
            item.color === "red"
              ? "bg-red-100 text-red-700"
              : item.color === "green"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-amber-100 text-amber-700";
          return (
            <div key={item.name} className="bg-white rounded-xl p-3 border border-white/50 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-slate-700 truncate max-w-[60%]">{item.name}</span>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${badgeStyle}`}>{item.status}</span>
              </div>
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${pct}%`, backgroundColor: barColor }}
                />
              </div>
              <div className="text-[9px] text-slate-400">
                {item.sisa} / {item.maks} unit
              </div>
            </div>
          );
        })}
      </div>
    ),
  },
  {
    key: "multi",
    title: "Multi-Outlet & Multi-User",
    description:
      "Kelola semua cabang dalam satu platform. Tetapkan peran dan akses untuk setiap staf — dari kasir, admin gudang, hingga manajer — dengan kontrol penuh di tangan Anda.",
    icon: <ShoppingBag className="w-5 h-5" />,
    screenshot: (
      <div className="w-full h-full bg-gradient-to-br from-[#FFF7ED] to-[#FFFBEB] rounded-2xl border border-orange-100 p-6 flex flex-col gap-4">
        <div className="text-sm font-bold text-slate-700">Manajemen Outlet & Tim</div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { name: "Outlet Pusat", status: "Online", tx: "52 transaksi", color: "emerald" },
            { name: "Cabang Utara", status: "Online", tx: "31 transaksi", color: "emerald" },
            { name: "Cabang Selatan", status: "Offline", tx: "0 transaksi", color: "slate" },
            { name: "Cabang Barat", status: "Online", tx: "18 transaksi", color: "emerald" },
          ].map((outlet) => (
            <div key={outlet.name} className="bg-white rounded-xl p-3 border border-white/50">
              <div className="flex items-center gap-1.5 mb-1">
                <div className={`w-1.5 h-1.5 rounded-full ${outlet.status === "Online" ? "bg-emerald-400 animate-pulse" : "bg-slate-300"}`} />
                <span className="text-[10px] font-bold text-slate-600">{outlet.name}</span>
              </div>
              <div className="text-[9px] text-slate-400">{outlet.tx}</div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-xl border border-white/50 p-3">
          <div className="text-[10px] font-bold text-slate-600 mb-2">Anggota Tim</div>
          <div className="flex gap-1.5 flex-wrap">
            {["Admin", "Kasir", "Gudang", "Manajer", "Owner"].map((role) => (
              <span key={role} className="text-[9px] bg-orange-100 text-orange-700 font-bold px-2 py-0.5 rounded-full">
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    key: "ai",
    title: "Asisten AI Bisnis Cerdas",
    description:
      "Tanya apa saja tentang bisnis Anda dan dapatkan jawaban instan. Dari rekomendasi menu terlaris, prediksi stok, hingga strategi promo — semuanya berbasis data nyata Anda.",
    icon: <Sparkles className="w-5 h-5" />,
    screenshot: (
      <div className="w-full h-full bg-gradient-to-br from-[#1E293B] to-[#0F172A] rounded-2xl border border-slate-700 p-6 flex flex-col gap-4 text-white">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-bold">Asisten AI TERATUR</span>
        </div>
        <div className="flex-1 space-y-3">
          <div className="bg-slate-700/50 rounded-xl p-3 text-[10px] text-slate-300 leading-relaxed">
            "Menu apa yang paling menguntungkan minggu ini?"
          </div>
          <div className="space-y-2">
            <div className="bg-purple-500/20 border border-purple-500/30 rounded-xl p-3 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="text-[10px] font-bold text-green-400">Top Revenue</span>
              </div>
              <p className="text-[10px] text-slate-300">Es Kopi Susu Teratur — Margin 68%</p>
            </div>
            <div className="bg-red-500/20 border border-red-500/30 rounded-xl p-3 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                <span className="text-[10px] font-bold text-red-400">Stok Kritis</span>
              </div>
              <p className="text-[10px] text-slate-300">Susu UHT habis dalam ~1 hari</p>
            </div>
            <div className="bg-blue-500/20 border border-blue-500/30 rounded-xl p-3 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span className="text-[10px] font-bold text-blue-400">Rekomendasi</span>
              </div>
              <p className="text-[10px] text-slate-300">Bundle Paket Pagi → potensi +18% AOV</p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <input
            className="flex-1 bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-[10px] text-slate-300 placeholder-slate-500 outline-none"
            placeholder="Tanya sesuatu..."
            readOnly
          />
          <button className="bg-purple-500 text-white text-[10px] font-bold px-3 py-2 rounded-lg">Kirim</button>
        </div>
      </div>
    ),
  },
];

const ZenFeatures: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const featureRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const headerObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHeaderVisible(true);
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) headerObserver.observe(sectionRef.current);
    return () => headerObserver.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-index"));
            setActiveIndex(idx);
          }
        });
      },
      {
        threshold: 0.5,
        rootMargin: "-20% 0px -20% 0px",
      }
    );

    featureRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        .zen-feature-text {
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
                      filter 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .zen-feature-text.hidden-state {
          transform: translateY(20px);
          opacity: 0;
          filter: blur(4px);
        }
        .zen-feature-text.visible-state {
          transform: translateY(0);
          opacity: 1;
          filter: blur(0);
        }

        .zen-feature-item {
          transition: opacity 0.4s ease, transform 0.4s ease;
        }
        .zen-feature-item.is-active {
          opacity: 1;
        }
        .zen-feature-item:not(.is-active) {
          opacity: 0.4;
        }

        .zen-preview-panel {
          position: sticky;
          top: 1.5rem;
          height: fit-content;
        }

        .zen-preview-container {
          position: relative;
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .zen-mobile-tab {
          transition: all 0.25s ease;
          white-space: nowrap;
        }
        .zen-mobile-tab.active {
          background: var(--color-textdark);
          color: var(--color-surface);
          font-weight: 700;
        }
        .zen-mobile-tab:not(.active) {
          color: var(--color-textlight);
          background: transparent;
        }
      `}</style>

      <section ref={sectionRef} id="features" className="relative w-full flex flex-col py-8 text-start lg:py-16 px-2 sm:px-4 overflow-hidden">
        {/* Section Header */}
        <div className="max-w-7xl mx-auto w-full">
          <p className="mb-3 text-2xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
            {["Produktivitas", "terbaik"].map((word, i) => (
              <React.Fragment key={i}>
                <span
                  className={`zen-feature-text inline-block ${
                    headerVisible ? "visible-state" : "hidden-state"
                  }`}
                  style={{ transitionDelay: headerVisible ? `${i * 80}ms` : "0ms" }}
                >
                  {word}
                  {i === 0 ? " " : ""}
                </span>
                {i === 0 && " "}
              </React.Fragment>
            ))}
          </p>
          <p
            className={`zen-feature-text text-textlight text-base md:text-lg mb-12 max-w-xl ${
              headerVisible ? "visible-state" : "hidden-state"
            }`}
            style={{ transitionDelay: headerVisible ? "200ms" : "0ms" }}
          >
            TERATUR hadir dengan fitur lengkap yang membantu Anda tetap produktif dan fokus. Aplikasi bisnis bukan sekedar alat — tapi mitra kerja terbaik Anda.
          </p>
        </div>

        {/* Mobile Tab Navigation */}
        <div className="lg:hidden max-w-7xl mx-auto w-full mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {features.map((f, i) => (
              <button
                key={f.key}
                onClick={() => setActiveIndex(i)}
                className={`zen-mobile-tab flex items-center gap-1.5 px-4 py-2 rounded-full text-sm border border-gray-200 ${
                  activeIndex === i ? "active" : ""
                }`}
              >
                {f.icon}
                {f.title.split(" ").slice(0, 2).join(" ")}
              </button>
            ))}
          </div>

          {/* Mobile Preview */}
          <div className="mt-4 h-64 rounded-2xl overflow-hidden">
            {features[activeIndex].screenshot}
          </div>

          {/* Mobile feature description */}
          <div className="mt-4">
            <h3 className="text-xl font-bold text-textdark mb-2">{features[activeIndex].title}</h3>
            <p className="text-textlight text-sm leading-relaxed">{features[activeIndex].description}</p>
          </div>
        </div>

        {/* Desktop: Split layout */}
        <div className="hidden lg:flex max-w-7xl mx-auto w-full gap-8 lg:justify-between lg:gap-4">
          {/* Left: Feature list (scrollable) */}
          <div className="w-1/3 flex flex-col gap-3">
            {features.map((feature, i) => (
              <div
                key={feature.key}
                ref={(el) => { featureRefs.current[i] = el; }}
                data-index={i}
                className={`zen-feature-item p-6 rounded-2xl cursor-pointer border transition-all duration-300 ${
                  activeIndex === i
                    ? "is-active bg-white border-gray-200 shadow-sm"
                    : "border-transparent hover:border-gray-100"
                }`}
                onClick={() => {
                  setActiveIndex(i);
                  featureRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{
                      background: activeIndex === i ? "#00b4d8" : "#f1f5f9",
                      color: activeIndex === i ? "white" : "#64748b",
                    }}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="text-base font-bold text-textdark leading-tight">{feature.title}</h3>
                </div>
                {activeIndex === i && (
                  <p className="text-sm text-textlight leading-relaxed">
                    {feature.description}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Right: Preview panel (sticky) */}
          <div className="w-3/5 zen-preview-panel">
            <div className="zen-preview-container rounded-2xl overflow-hidden h-[430px]">
              {features[activeIndex].screenshot}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ZenFeatures;
