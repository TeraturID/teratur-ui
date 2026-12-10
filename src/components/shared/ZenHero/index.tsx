import React, { useEffect, useRef, useState } from "react";

const ZenHero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const words = ["selamat", "datang", "di", "masa", "depan", "bisnis", "Anda"];
  const accentWords = ["masa", "depan"];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap');

        .zen-hero-word {
          display: inline-block;
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1), 
                      opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
                      filter 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .zen-hero-word.hidden-state {
          transform: translateY(20px);
          opacity: 0.001;
          filter: blur(4px);
        }
        .zen-hero-word.visible-state {
          transform: translateY(0px);
          opacity: 1;
          filter: blur(0px);
        }

        .zen-hero-sub.hidden-state {
          transform: translateY(20px);
          opacity: 0.001;
          filter: blur(4px);
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
                      filter 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .zen-hero-sub.visible-state {
          transform: translateY(0px);
          opacity: 1;
          filter: blur(0px);
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
                      filter 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .zen-cta-btn {
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .zen-cta-btn:hover {
          transform: scale(1.02);
        }
        .zen-cta-btn:active {
          transform: scale(0.98);
        }

        .zen-hero-video {
          transform-origin: top center;
          border-radius: 1rem;
          box-shadow: 0 40px 80px rgba(0,0,0,0.15);
        }

        .zen-hero-video.hidden-state {
          transform: translateY(20px);
          opacity: 0.001;
          filter: blur(4px);
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
                      filter 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .zen-hero-video.visible-state {
          transform: translateY(0);
          opacity: 1;
          filter: blur(0);
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
                      filter 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .zen-social-link {
          transition: color 0.2s, transform 0.2s;
        }
        .zen-social-link:hover {
          transform: scale(1.15);
          color: var(--color-primary);
        }
      `}</style>

      <section
        ref={heroRef}
        className="w-full flex flex-col items-center gap-6 pt-28 sm:pt-32 md:pt-36 pb-10 text-center lg:gap-8 lg:pb-16 px-4"
      >
        {/* Headline */}
        <div className="flex h-full flex-col items-center justify-center gap-4 md:gap-6">
          <div className="flex flex-col items-center justify-center gap-3 md:gap-6">
            <div>
              <h1
                className="mb-[0.4rem] font-semibold relative px-4 text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                {words.map((word, i) => (
                  <React.Fragment key={i}>
                    <b
                      className={`zen-hero-word font-normal ${
                        accentWords.includes(word)
                          ? "text-[#84C163] italic"
                          : "text-textdark"
                      } ${visible ? "visible-state" : "hidden-state"}`}
                      style={{
                        transitionDelay: visible ? `${i * 60}ms` : "0ms",
                      }}
                    >
                      {word}
                    </b>
                    {i < words.length - 1 && " "}
                    {/* Line break after "di" (index 2) */}
                    {i === 2 && <br className="hidden md:block" />}
                  </React.Fragment>
                ))}
              </h1>

              <p
                className={`zen-hero-sub px-4 text-center lg:px-0 text-textlight text-base md:text-lg max-w-xl mx-auto mt-4 ${
                  visible ? "visible-state" : "hidden-state"
                }`}
                style={{ transitionDelay: visible ? "480ms" : "0ms" }}
              >
                Dirancang indah, terfokus pada privasi, dan penuh fitur canggih.{" "}
                <br className="hidden sm:inline" />
                Kami peduli pada pengalaman Anda, bukan data Anda.
              </p>
            </div>

            {/* CTA Buttons */}
            <div
              className={`zen-hero-sub flex w-2/3 flex-col items-center justify-center gap-3 sm:gap-4 md:w-fit md:flex-row ${
                visible ? "visible-state" : "hidden-state"
              }`}
              style={{ transitionDelay: visible ? "560ms" : "0ms" }}
            >
              <a
                href="/auth/register"
                className="zen-cta-btn flex items-center justify-center gap-2 rounded-xl px-6 py-4 w-fit bg-[#84C163] hover:bg-[#72ad52] text-white shadow-lg shadow-[#84C163]/30 font-semibold text-sm"
              >
                Coba Gratis Sekarang
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
              <a
                href="/donate"
                className="zen-cta-btn flex items-center justify-center gap-2 rounded-xl px-6 py-4 w-fit bg-gray-100 text-textdark font-semibold text-sm"
              >
                Lihat Demo ❤️
              </a>
            </div>
          </div>

          {/* Social Links */}
          <ul
            className={`zen-hero-sub flex items-center gap-4 opacity-70 ${
              visible ? "visible-state" : "hidden-state"
            }`}
            style={{ transitionDelay: visible ? "640ms" : "0ms" }}
          >
            {/* GitHub */}
            <li>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="zen-social-link text-textlight"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 512 512"
                  fill="currentColor"
                >
                  <path d="M216.5 362.5c-66-8-112.5-55.5-112.5-117 0-25 9-52 24-70-6.5-16.5-5.5-51.5 2-66 20-2.5 47 8 63 22.5 19-6 39-9 63.5-9s44.5 3 62.5 8.5c15.5-14 43-24.5 63-22 7 13.5 8 48.5 1.5 65.5 16 19 24.5 44.5 24.5 70.5 0 61.5-46.5 108-113.5 116.5 17 11 28.5 35 28.5 62.5l0 52C323 491.5 335.5 500 350.5 494 441 459.5 512 369 512 257 512 115.5 397 0 255.5 0S0 115.5 0 257c0 111 70.5 203 165.5 237.5 13.5 5 26.5-4 26.5-17.5l0-40c-7 3-16 5-24 5-33 0-52.5-18-66.5-51.5-5.5-13.5-11.5-21.5-23-23-6-.5-8-3-8-6 0-6 10-10.5 20-10.5 14.5 0 27 9 40 27.5 10 14.5 20.5 21 33 21s20.5-4.5 32-16c8.5-8.5 15-16 21-21z" />
                </svg>
              </a>
            </li>
            {/* Twitter/X */}
            <li>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter/X"
                className="zen-social-link text-textlight"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 448 512"
                  fill="currentColor"
                >
                  <path d="M357.2 48L427.8 48 273.6 224.2 455 464 313 464 201.7 318.6 74.5 464 3.8 464 168.7 275.5-5.2 48 140.4 48 240.9 180.9 357.2 48zM332.4 421.8l39.1 0-252.4-333.8-42 0 255.3 333.8z" />
                </svg>
              </a>
            </li>
            {/* Instagram */}
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="zen-social-link text-textlight"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </li>
            {/* YouTube */}
            <li>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="zen-social-link text-textlight"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </li>
          </ul>
        </div>

        {/* Hero Dashboard Preview - App mockup */}
        <div
          className={`zen-hero-sub w-full max-w-4xl mx-auto ${
            visible ? "visible-state" : "hidden-state"
          }`}
          style={{ transitionDelay: visible ? "720ms" : "0ms" }}
        >
          <div className="zen-hero-video overflow-hidden bg-gray-50 border border-gray-200">
            {/* Browser chrome mockup */}
            <div className="flex items-center gap-2 px-4 py-3 bg-gray-100 border-b border-gray-200">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <div className="flex-1 mx-4 bg-white rounded-lg border border-gray-200 h-6 flex items-center px-3 gap-2 max-w-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-[11px] text-gray-400 font-mono">
                  app.teratur.id/dashboard
                </span>
              </div>
              <div className="flex items-center gap-2 ml-auto">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
                  Live
                </span>
              </div>
            </div>

            {/* Dashboard UI Mockup */}
            <div className="p-6 bg-white min-h-[320px] flex gap-4">
              {/* Sidebar */}
              <div className="hidden sm:flex flex-col gap-2 w-48 shrink-0">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                    <span className="text-white text-xs font-black">T</span>
                  </div>
                  <span className="text-sm font-bold text-textdark">
                    TERATUR
                  </span>
                </div>
                {[
                  { icon: "📊", label: "Dashboard", active: true },
                  { icon: "🛒", label: "Kasir POS", active: false },
                  { icon: "📦", label: "Inventaris", active: false },
                  { icon: "👥", label: "Pelanggan", active: false },
                  { icon: "📈", label: "Laporan", active: false },
                  { icon: "⚙️", label: "Pengaturan", active: false },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                      item.active
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-textlight hover:bg-gray-100"
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Main content */}
              <div className="flex-1 space-y-4 min-w-0">
                {/* Stats row */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    {
                      label: "Omset Hari Ini",
                      value: "Rp 12,4 Jt",
                      change: "+24%",
                      color: "#00b4d8",
                    },
                    {
                      label: "Transaksi",
                      value: "147",
                      change: "+18%",
                      color: "#80c05e",
                    },
                    {
                      label: "Pelanggan Baru",
                      value: "32",
                      change: "+9%",
                      color: "#a78bfa",
                    },
                    {
                      label: "Item Terjual",
                      value: "468",
                      change: "+31%",
                      color: "#fbbf24",
                    },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="p-3 rounded-xl border border-gray-100 bg-gray-50"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] text-gray-400 font-medium leading-tight">
                          {stat.label}
                        </span>
                        <span
                          className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                          style={{
                            backgroundColor: stat.color + "20",
                            color: stat.color,
                          }}
                        >
                          {stat.change}
                        </span>
                      </div>
                      <div className="text-sm font-black text-textdark">
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chart area */}
                <div className="bg-gray-50 rounded-xl border border-gray-100 p-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold text-textdark">
                      Grafik Penjualan Harian
                    </span>
                    <span className="text-[10px] text-textlight">
                      7 hari terakhir
                    </span>
                  </div>
                  <div className="flex items-end gap-1.5 h-20">
                    {[35, 55, 48, 72, 91, 85, 68].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-md"
                        style={{
                          height: `${(h / 91) * 100}%`,
                          background:
                            i === 4
                              ? "linear-gradient(180deg, #00b4d8, #0090aa)"
                              : "#E2E8F0",
                        }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between mt-1">
                    {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map(
                      (d) => (
                        <span
                          key={d}
                          className="text-[9px] text-gray-400 flex-1 text-center"
                        >
                          {d}
                        </span>
                      )
                    )}
                  </div>
                </div>

                {/* Recent transactions */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-textdark">
                    Transaksi Terakhir
                  </span>
                  {[
                    {
                      item: "Es Kopi Susu × 2, Croissant × 1",
                      total: "Rp 72.000",
                      time: "15:41",
                    },
                    {
                      item: "Matcha Latte × 1",
                      total: "Rp 25.000",
                      time: "15:38",
                    },
                    {
                      item: "Waffle Ice Cream × 2",
                      total: "Rp 82.000",
                      time: "15:33",
                    },
                  ].map((tx, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2 border border-gray-100"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-6 h-6 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                          <svg
                            className="w-3 h-3 text-emerald-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                        <span className="text-[10px] font-semibold text-textdark truncate">
                          {tx.item}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 ml-2">
                        <span className="text-[9px] text-textlight">
                          {tx.time}
                        </span>
                        <span className="text-[10px] font-black text-emerald-600">
                          {tx.total}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ZenHero;
