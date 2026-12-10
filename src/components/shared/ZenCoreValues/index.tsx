import React, { useEffect, useRef, useState } from "react";
import { Github } from "lucide-react";

interface CoreValue {
  icon: string;
  title: string;
  description: string;
}

const coreValues: CoreValue[] = [
  {
    icon: "🔒",
    title: "Privasi Terjamin",
    description:
      "Data bisnis Anda sepenuhnya milik Anda. Kami tidak menjual, tidak berbagi, dan tidak mengintip aktivitas Anda.",
  },
  {
    icon: "⚡",
    title: "Performa Tinggi",
    description:
      "Dirancang untuk kecepatan. Bahkan dengan ratusan transaksi per hari, sistem kami tetap mulus tanpa lag.",
  },
  {
    icon: "🌿",
    title: "Sederhana, Namun Kuat",
    description:
      "Antarmuka bersih yang bisa langsung digunakan tanpa perlu pelatihan panjang. Mudah untuk semua kalangan.",
  },
];

const useReveal = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.25 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
};

const ZenCoreValues: React.FC = () => {
  const { ref: headerRef, visible: headerVisible } = useReveal();
  const { ref: valuesRef, visible: valuesVisible } = useReveal();
  const { ref: imageRef, visible: imageVisible } = useReveal();

  return (
    <>
      <style>{`
        .zen-reveal {
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
                      filter 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .zen-reveal.hidden-state {
          transform: translateY(20px);
          opacity: 0;
          filter: blur(4px);
        }
        .zen-reveal.visible-state {
          transform: translateY(0);
          opacity: 1;
          filter: blur(0);
        }

        .zen-community-image {
          border-radius: 1.5rem;
          box-shadow: 0 20px 60px rgba(0,0,0,0.08);
        }
      `}</style>

      <section
        id="community"
        className="relative w-full flex flex-col items-center gap-6 py-10 text-start md:text-center lg:py-20 px-2 sm:px-4"
      >
        {/* Header */}
        <div ref={headerRef} className="max-w-2xl mx-auto text-center">
          <h2 className="mb-3 text-2xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
            {["Nilai", "Inti", "Kami"].map((word, i) => (
              <span
                key={i}
                className={`zen-reveal inline-block mr-3 ${
                  headerVisible ? "visible-state" : "hidden-state"
                }`}
                style={{ transitionDelay: headerVisible ? `${i * 80}ms` : "0ms" }}
              >
                {word}
              </span>
            ))}
          </h2>
          <p
            className={`zen-reveal text-textlight text-base lg:w-2/3 lg:mx-auto ${
              headerVisible ? "visible-state" : "hidden-state"
            }`}
            style={{ transitionDelay: headerVisible ? "280ms" : "0ms" }}
          >
            Kami menjadikannya bukan hanya prioritas, tapi kewajiban — memastikan TERATUR
            selalu menjaga keseimbangan antara keindahan, performa, dan privasi.
          </p>
        </div>

        {/* Value Badges */}
        <div
          ref={valuesRef}
          className="flex w-full flex-wrap gap-3 sm:gap-8 md:justify-center max-w-4xl"
        >
          {/* Open Source badge */}
          <div
            className={`zen-reveal flex items-center gap-2 ${
              valuesVisible ? "visible-state" : "hidden-state"
            }`}
            style={{ transitionDelay: valuesVisible ? "0ms" : "0ms" }}
          >
            <a
              href="https://github.com"
              className="flex items-center justify-center gap-2 rounded-xl px-5 py-3 bg-gray-100 text-textdark hover:bg-gray-200 transition-colors font-medium text-sm"
            >
              <Github className="w-4 h-4" />
              <span>Gratis & Terjangkau</span>
            </a>
          </div>

          {coreValues.slice(1).map((val, i) => (
            <div
              key={val.title}
              className={`zen-reveal flex items-center gap-3 ${
                valuesVisible ? "visible-state" : "hidden-state"
              }`}
              style={{ transitionDelay: valuesVisible ? `${(i + 1) * 100}ms` : "0ms" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-[#84C163]"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <span className="text-textdark font-medium text-sm">{val.title}</span>
            </div>
          ))}

          <div
            className={`zen-reveal flex items-center gap-3 ${
              valuesVisible ? "visible-state" : "hidden-state"
            }`}
            style={{ transitionDelay: valuesVisible ? "300ms" : "0ms" }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[#84C163]"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
            <span className="text-textdark font-medium text-sm">Selalu diperbarui & terjamin</span>
          </div>
        </div>

        {/* Visual: Dashboard screenshot mockup */}
        <div
          ref={imageRef}
          className={`zen-reveal w-full max-w-5xl mx-auto ${
            imageVisible ? "visible-state" : "hidden-state"
          }`}
          style={{ transitionDelay: imageVisible ? "100ms" : "0ms" }}
        >
          {/* Large mockup visual */}
          <div className="zen-community-image overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {/* Left side stats */}
              <div className="space-y-3">
                <div className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-4">Performa Bisnis</div>
                {[
                  { label: "Total Penjualan", value: "Rp 2.4 M", change: "+32%" },
                  { label: "Kepuasan Pelanggan", value: "98.2%", change: "+2.1%" },
                  { label: "Efisiensi Operasional", value: "94%", change: "+15%" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white/5 rounded-2xl p-4 border border-white/10">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-slate-400 text-xs">{stat.label}</span>
                      <span className="text-emerald-400 text-xs font-bold">{stat.change}</span>
                    </div>
                    <div className="text-white text-xl font-black">{stat.value}</div>
                  </div>
                ))}
              </div>

              {/* Middle - Main visual */}
              <div className="flex flex-col gap-4">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex-1">
                  <div className="text-slate-400 text-xs font-semibold mb-3">Tren Pertumbuhan</div>
                  <div className="flex items-end gap-1.5 h-32">
                    {[30, 45, 38, 60, 75, 85, 70, 90, 95, 88, 92, 100].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-md"
                        style={{
                          height: `${h}%`,
                          background:
                            i >= 9
                              ? `linear-gradient(180deg, #00b4d8, #0090aa)`
                              : "rgba(255,255,255,0.1)",
                        }}
                      />
                    ))}
                  </div>
                </div>
                <div className="bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 rounded-2xl p-5">
                  <div className="text-slate-300 text-xs font-semibold mb-1">Omset Bulan Ini</div>
                  <div className="text-white text-3xl font-black">Rp 124 Jt</div>
                  <div className="text-emerald-400 text-sm font-bold mt-1">↑ +47% dari bulan lalu</div>
                </div>
              </div>

              {/* Right side - Recent activity */}
              <div className="space-y-3">
                <div className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-4">Aktivitas Terkini</div>
                {[
                  { action: "Transaksi baru", desc: "Es Kopi Susu × 3", time: "2 menit lalu", color: "#22c55e" },
                  { action: "Stok hampir habis", desc: "Susu UHT Full Cream", time: "15 menit lalu", color: "#ef4444" },
                  { action: "Pelanggan baru", desc: "Budi Santoso terdaftar", time: "32 menit lalu", color: "#a78bfa" },
                  { action: "Laporan siap", desc: "Laporan harian tersedia", time: "1 jam lalu", color: "#00b4d8" },
                ].map((act) => (
                  <div key={act.desc} className="bg-white/5 rounded-2xl p-3.5 border border-white/10 flex items-start gap-3">
                    <div
                      className="w-2 h-2 rounded-full shrink-0 mt-1.5"
                      style={{ backgroundColor: act.color }}
                    />
                    <div>
                      <div className="text-white text-xs font-semibold">{act.action}</div>
                      <div className="text-slate-400 text-[10px]">{act.desc}</div>
                      <div className="text-slate-500 text-[9px] mt-0.5">{act.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ZenCoreValues;
