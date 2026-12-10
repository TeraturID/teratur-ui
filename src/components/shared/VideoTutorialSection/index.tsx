import React, { useState, useEffect, useRef } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  ShoppingBag,
  Scale,
  BellRing,
  TrendingUp,
  ExternalLink,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../../router/routes";

interface ChapterData {
  id: number;
  pillTitle: string;
  chapterTitle: string;
  fileName: string;
  stepBadge: string;
  startTime: number; // in seconds
  caption: string;
  codeSnippet: string;
  badgeColor: string;
  previewType: "pos" | "deduction" | "jit" | "pnl";
}

const TOTAL_DURATION = 200; // 03:20 in seconds

const CHAPTERS: ChapterData[] = [
  {
    id: 0,
    pillTitle: "01. Kasir POS",
    chapterTitle: "Bab 01 — Kasir POS & Transaksi Multi-Metode Cepat",
    fileName: "01-pos-checkout.tsx",
    stepBadge: "LANGKAH 1 / 4",
    startTime: 0,
    badgeColor: "bg-emerald-500",
    caption:
      "Input pesanan pelanggan dalam 3 detik, otomatis kalkulasi diskon & integrasi cetak struk kasir.",
    codeSnippet: `// Kasir Teratur: Checkout instan dengan Auto HPP
await teraturPOS.processCheckout({
  orderId: "TRX-2026-089",
  items: ["1x Kopi Latte", "1x Croissant"],
  payment: "QRIS_INSTANT",
  autoPrintReceipt: true
});`,
    previewType: "pos",
  },
  {
    id: 1,
    pillTitle: "02. Auto Deduction",
    chapterTitle: "Bab 02 — Auto Stock Deduction & Perhitungan Resep HPP",
    fileName: "02-auto-deduction.ts",
    stepBadge: "LANGKAH 2 / 4",
    startTime: 50,
    badgeColor: "bg-sky-500",
    caption:
      "Stok bahan baku terpotong presisi per gram saat kasir mencetak struk transaksi tanpa hitung manual.",
    codeSnippet: `// Potong stok real-time per gram bahan resep
inventoryEngine.deductRecipe({
  espressoBeans: -18, // gram
  freshMilk: -150,    // ml
  paperCup8oz: -1,    // pcs
  recalculateHPP: true // Update margin
});`,
    previewType: "deduction",
  },
  {
    id: 2,
    pillTitle: "03. Stok JIT",
    chapterTitle: "Bab 03 — Just-In-Time (JIT) & Peringatan Stok Minimum",
    fileName: "03-jit-replenishment.ts",
    stepBadge: "LANGKAH 3 / 4",
    startTime: 100,
    badgeColor: "bg-amber-500",
    caption:
      "Notifikasi otomatis saat stok bahan baku mendekati batas minimum dan rekomendasi PO ke supplier.",
    codeSnippet: `// Monitoring ambang batas stok otomatis (JIT)
if (currentStock <= safetyStockLimit) {
  alerts.triggerSupplierPO({
    supplier: "Susu Barista Prima",
    reorderQty: 24, // liter
    status: "AUTO_PO_READY"
  });
}`,
    previewType: "jit",
  },
  {
    id: 3,
    pillTitle: "04. Laporan Finansial",
    chapterTitle: "Bab 04 — Laporan Keuangan, Omzet & Laba Bersih Real-Time",
    fileName: "04-financial-report.ts",
    stepBadge: "LANGKAH 4 / 4",
    startTime: 150,
    badgeColor: "bg-emerald-400",
    caption:
      "Rekapitulasi penjualan kotor, HPP, waste bahan, dan laba bersih tersaji otomatis setiap akhir shift.",
    codeSnippet: `// Rekap laporan omzet & laba bersih harian
const shiftReport = financeEngine.generateReport({
  grossRevenue: "Rp 4.850.000",
  totalHPP: "Rp 1.455.000",
  netProfit: "Rp 3.395.000",
  wasteCost: "Rp 0"
});`,
    previewType: "pnl",
  },
];

interface VideoTutorialSectionProps {
  showSectionHeader?: boolean;
  standalone?: boolean;
  className?: string;
}

export const VideoTutorialSection: React.FC<VideoTutorialSectionProps> = ({
  showSectionHeader = true,
  standalone = false,
  className = "",
}) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);
  const [volume, setVolume] = useState<number>(80);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const scrubberRef = useRef<HTMLDivElement>(null);

  // Synchronize playback progress timer
  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | null = null;
    if (isActive && isPlaying) {
      timer = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= TOTAL_DURATION) {
            setIsPlaying(false);
            return TOTAL_DURATION;
          }
          const next = prev + 1;
          // Determine current chapter according to time
          if (next >= 150) {
            setActiveChapterIndex(3);
          } else if (next >= 100) {
            setActiveChapterIndex(2);
          } else if (next >= 50) {
            setActiveChapterIndex(1);
          } else {
            setActiveChapterIndex(0);
          }
          return next;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isActive, isPlaying]);

  // Activate player from idle wireframe
  const activateVideoPlayer = () => {
    setIsActive(true);
    setIsPlaying(true);
  };

  // Reset back to idle wireframe
  const resetToWireframeIdle = () => {
    setIsActive(false);
    setIsPlaying(false);
    setCurrentTime(0);
    setActiveChapterIndex(0);
  };

  // Toggle play/pause
  const toggleActivePlayback = () => {
    if (currentTime >= TOTAL_DURATION) {
      setCurrentTime(0);
      setActiveChapterIndex(0);
    }
    setIsPlaying((prev) => !prev);
  };

  // Toggle mute
  const toggleVideoMute = () => {
    setIsMuted((prev) => !prev);
  };

  // Select chapter
  const selectTutorialChapter = (index: number) => {
    setActiveChapterIndex(index);
    const targetChapter = CHAPTERS[index];
    if (targetChapter) {
      setCurrentTime(targetChapter.startTime);
    }
    if (!isPlaying) {
      setIsPlaying(true);
    }
  };

  // Format time mm:ss
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  // Handle scrubber click or drag
  const handleScrubberClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrubberRef.current) return;
    const rect = scrubberRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    const newTime = Math.floor(ratio * TOTAL_DURATION);
    setCurrentTime(newTime);

    if (newTime >= 150) {
      setActiveChapterIndex(3);
    } else if (newTime >= 100) {
      setActiveChapterIndex(2);
    } else if (newTime >= 50) {
      setActiveChapterIndex(1);
    } else {
      setActiveChapterIndex(0);
    }
  };

  const progressPercent = Math.min(
    100,
    Math.max(0, (currentTime / TOTAL_DURATION) * 100),
  );

  const currentChapter = CHAPTERS[activeChapterIndex] || CHAPTERS[0];

  return (
    <section
      id="video-tutorial-section"
      className={` py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-12 my-6 sm:my-10 ${className}`}
      data-aos="fade-up"
    >
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
        {/* Header Bagian Tutorial - Template Teratur */}
        {showSectionHeader && (
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Pelajari Cara Kerja Teratur Lebih Mudah & Interaktif
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-slate-600 font-medium leading-relaxed">
              Mengatur keuangan dan pos dengan teratur.id
            </p>
          </div>
        )}

        {/* Kotak Pemutar Video Berujung Membulat Besar (Hitam Pekat #0A0A0A) dengan Rasio 16:9 */}
        <div
          id="video-rounded-box"
          className="relative w-full aspect-video rounded-[24px] sm:rounded-[32px] lg:rounded-[36px] bg-neutral-950 shadow-2xl shadow-black/25 overflow-hidden transition-colors duration-500 border border-neutral-800"
        >
          {/* =============================================================== */}
          {/* TAMPILAN IDLE / DIAM (KOTAK HITAM PEKAT + PLAY PUTIH KONTRAS)   */}
          {/* =============================================================== */}
          <button
            id="idle-play-trigger"
            onClick={activateVideoPlayer}
            aria-label="Putar Video Tutorial"
            className={`absolute inset-0 z-20 w-full h-full flex flex-col items-center justify-center bg-radial from-neutral-900/80 via-neutral-950/95 to-neutral-950 hover:bg-neutral-900/90 transition-all cursor-pointer group focus:outline-none p-4 sm:p-8 ${
              isActive ? "hidden pointer-events-none" : "flex"
            }`}
          >
            {/* Background Grid Accent */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(#84C163 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />

            {/* Glowing Accent Orb */}
            <div className="absolute w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-[#84C163]/10 blur-3xl pointer-events-none group-hover:bg-[#84C163]/15 transition-all duration-700" />

            {/* Ikon Segitiga Play Besar Berwarna Putih Bersih (#FFFFFF) */}
            <div
              id="idle-play-triangle"
              className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-110 mb-4 sm:mb-6"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-white text-neutral-950 flex items-center justify-center shadow-xl shadow-white/10 group-hover:shadow-white/20 transition-all">
                <Play className="w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11 fill-current ml-1" />
              </div>
              <span className="absolute -inset-2 rounded-full border border-white/20 group-hover:border-white/40 animate-pulse pointer-events-none" />
            </div>
          </button>

          {/* =============================================================== */}
          {/* TAMPILAN PEMUTAR VIDEO INTERAKTIF AKTIF (SAAT DIKLIK)           */}
          {/* =============================================================== */}
          <div
            id="active-video-player"
            className={`${
              isActive ? "flex" : "hidden"
            } absolute inset-0 z-10 flex flex-col justify-between bg-neutral-950 text-white select-none`}
          >
            {/* Header Atas Pemutar (Judul Bab Aktif & Tombol Kembali ke Tampilan Awal) */}
            <div className="relative z-20 flex items-center justify-between gap-3 px-3.5 sm:px-7 pt-3 sm:pt-6 shrink-0">
              <div className="flex items-center gap-2.5 bg-white/[0.06] backdrop-blur-md border border-white/10 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full">
                <span
                  id="player-status-dot"
                  className={`w-2 h-2 rounded-full ${
                    isPlaying ? "bg-emerald-400 animate-pulse" : "bg-amber-400"
                  }`}
                />
                <span
                  id="player-chapter-label"
                  className="text-[11px] sm:text-xs font-semibold text-neutral-200 truncate max-w-[190px] sm:max-w-none"
                >
                  {currentChapter.chapterTitle}
                </span>
              </div>

              <button
                onClick={resetToWireframeIdle}
                title="Kembali ke tampilan awal"
                className="px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-white/[0.06] hover:bg-white/15 backdrop-blur-md border border-white/10 text-[11px] sm:text-xs font-semibold text-neutral-200 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3 h-3 text-neutral-300" />
                <span>Tutup Video</span>
              </button>
            </div>

            {/* Area Visual Simulasi Tutorial Langkah Demi Langkah */}
            <div className="relative flex-1 flex items-center justify-center px-3 sm:px-8 my-1 sm:my-2 overflow-hidden min-h-0">
              {/* Latar Grid Halus */}
              <div
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(#ffffff 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />

              {/* Kartu Demonstrasi Interaktif */}
              <div
                id="tutorial-visual-stage"
                className="relative w-full max-w-2xl bg-neutral-900/95 backdrop-blur-md border border-white/10 rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-2xl transition-all"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                    <span
                      id="demo-file-name"
                      className="ml-2 text-[10px] sm:text-xs font-mono text-neutral-300"
                    >
                      {currentChapter.fileName}
                    </span>
                  </div>
                  <span
                    id="demo-step-badge"
                    className="text-[10px] sm:text-[11px] font-mono px-2 sm:px-2.5 py-0.5 rounded-md bg-white/10 text-neutral-200 font-bold"
                  >
                    {currentChapter.stepBadge}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                  {/* Potongan Kode Tutorial */}
                  <div className="sm:col-span-7 bg-black/85 border border-white/5 rounded-xl p-2.5 sm:p-3 font-mono text-[10px] sm:text-xs leading-relaxed text-neutral-300 overflow-x-auto max-h-28 sm:max-h-36">
                    <pre
                      id="demo-code-block"
                      className="text-emerald-300 whitespace-pre"
                    >
                      {currentChapter.codeSnippet}
                    </pre>
                  </div>

                  {/* Pratinjau Objek Animasi Live Teratur */}
                  <div className="sm:col-span-5 h-20 sm:h-28 rounded-xl bg-black/60 border border-white/10 flex flex-col items-center justify-center gap-2 p-2.5 overflow-hidden">
                    {currentChapter.previewType === "pos" && (
                      <div className="w-full space-y-1.5">
                        <div className="flex items-center justify-between text-[10px] sm:text-xs text-neutral-300 bg-white/5 px-2 py-1 rounded">
                          <span className="flex items-center gap-1 font-semibold">
                            <ShoppingBag className="w-3 h-3 text-[#84C163]" />
                            1x Latte + Croissant
                          </span>
                          <span className="font-mono text-emerald-400 font-bold">
                            Rp 53.000
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[9px] sm:text-[10px] text-neutral-400 px-1">
                          <span>Status: Menunggu Bayar</span>
                          <span className="text-emerald-400 font-bold bg-emerald-500/20 px-1.5 py-0.5 rounded">
                            Lunas QRIS
                          </span>
                        </div>
                      </div>
                    )}

                    {currentChapter.previewType === "deduction" && (
                      <div className="w-full space-y-1 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <span className="text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-md bg-red-500/20 text-red-300 border border-red-500/30">
                            Kopi -18g
                          </span>
                          <span className="text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-300 border border-sky-500/30">
                            Susu -150ml
                          </span>
                        </div>
                        <p className="text-[9px] sm:text-[10px] text-emerald-400 font-mono font-medium mt-1">
                          <Scale className="w-3 h-3 inline mr-1 text-[#84C163]" />
                          Resep HPP Otomatis Terpotong
                        </p>
                      </div>
                    )}

                    {currentChapter.previewType === "jit" && (
                      <div className="w-full space-y-1.5 text-center">
                        <div className="inline-flex items-center gap-1.5 bg-amber-500/20 border border-amber-500/30 text-amber-300 px-2 py-1 rounded-md text-[10px] sm:text-xs font-bold">
                          <BellRing className="w-3 h-3 text-amber-400" />
                          <span>Stok Susu &lt; 5 Liter</span>
                        </div>
                        <p className="text-[9px] text-neutral-300 font-semibold">
                          Draft PO Siap Dikirim ke Supplier
                        </p>
                      </div>
                    )}

                    {currentChapter.previewType === "pnl" && (
                      <div className="w-full space-y-1 text-center">
                        <div className="flex items-center justify-around">
                          <div className="text-center">
                            <span className="block text-[9px] text-neutral-400">
                              Omzet
                            </span>
                            <span className="text-[10px] font-bold text-white">
                              4.85jt
                            </span>
                          </div>
                          <div className="text-center">
                            <span className="block text-[9px] text-neutral-400">
                              HPP
                            </span>
                            <span className="text-[10px] font-bold text-red-300">
                              1.45jt
                            </span>
                          </div>
                          <div className="text-center">
                            <span className="block text-[9px] text-emerald-400">
                              Profit
                            </span>
                            <span className="text-[10px] font-bold text-emerald-300">
                              3.39jt
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-center gap-1 text-[9px] text-emerald-400 font-bold">
                          <TrendingUp className="w-3 h-3" />
                          <span>Laba Bersih 70% Terkunci</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Teks Narasi / Subtitle Langkah Tutorial */}
                <p
                  id="demo-caption-text"
                  className="mt-2.5 text-center text-[11px] sm:text-xs text-neutral-200 font-medium line-clamp-2"
                >
                  {currentChapter.caption}
                </p>
              </div>
            </div>

            {/* Kontrol Bawah Pemutar Video + Pilihan Bab Ringan */}
            <div className="relative z-20 bg-gradient-to-t from-black via-black/90 to-transparent px-3.5 sm:px-7 pb-3 sm:pb-6 pt-4 sm:pt-6 space-y-2.5 sm:space-y-3 shrink-0">
              {/* Timeline Scrubber */}
              <div className="flex items-center gap-2 sm:gap-3">
                <span
                  id="video-time-current"
                  className="text-[10px] sm:text-[11px] font-mono text-neutral-300 w-9 sm:w-10 text-right"
                >
                  {formatTime(currentTime)}
                </span>
                <div
                  id="video-scrubber-bar"
                  ref={scrubberRef}
                  onClick={handleScrubberClick}
                  className="relative flex-1 h-1.5 sm:h-2 bg-white/20 rounded-full cursor-pointer group py-1"
                >
                  <div
                    id="video-scrubber-fill"
                    className="h-full bg-[#84C163] rounded-full transition-[width] duration-150"
                    style={{ width: `${progressPercent}%` }}
                  />
                  <div
                    id="video-scrubber-dot"
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white shadow-md shadow-black/50 scale-90 group-hover:scale-125 transition-transform"
                    style={{ left: `${progressPercent}%` }}
                  />
                </div>
                <span
                  id="video-time-total"
                  className="text-[10px] sm:text-[11px] font-mono text-neutral-400 w-9 sm:w-10"
                >
                  {formatTime(TOTAL_DURATION)}
                </span>
              </div>

              {/* Baris Kontrol & Pilihan Bab Tutorial */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                {/* Play/Pause & Volume */}
                <div className="flex items-center gap-2 sm:gap-3">
                  <button
                    id="btn-toggle-play"
                    onClick={toggleActivePlayback}
                    aria-label="Play atau Pause"
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white text-neutral-900 hover:bg-neutral-200 flex items-center justify-center transition-colors cursor-pointer shadow-md"
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    )}
                  </button>

                  <button
                    onClick={toggleVideoMute}
                    aria-label="Mute atau Unmute"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-3.5 h-3.5" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <input
                    id="active-volume-range"
                    type="range"
                    min="0"
                    max="100"
                    value={isMuted ? 0 : volume}
                    onChange={(e) => {
                      setVolume(Number(e.target.value));
                      if (isMuted) setIsMuted(false);
                    }}
                    aria-label="Volume"
                    className="hidden sm:block w-16 sm:w-20 accent-[#84C163] cursor-pointer h-1 bg-white/25 rounded-lg"
                  />
                </div>

                {/* Pilihan Bab Tutorial Ringan */}
                <div className="flex items-center gap-1.5 overflow-x-auto max-w-full py-0.5">
                  {CHAPTERS.map((chap, idx) => {
                    const isSelected = activeChapterIndex === idx;
                    return (
                      <button
                        key={chap.id}
                        onClick={() => selectTutorialChapter(idx)}
                        data-chapter={idx}
                        className={`chapter-pill px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold transition-all cursor-pointer shrink-0 ${
                          isSelected
                            ? "bg-white text-neutral-900 shadow-md font-bold scale-105"
                            : "bg-white/10 text-neutral-300 hover:bg-white/20"
                        }`}
                      >
                        {chap.pillTitle}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Sub-Note & Link ke Halaman Panduan Lengkap jika di Landing Page */}
        {!standalone && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs text-slate-500 font-medium">
            <p className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#84C163]" />
              Tutorial diperbarui untuk Teratur versi 2.4 F&amp;B Edition
            </p>
            <Link
              to={ROUTES.TUTORIAL}
              className="text-[#72ad52] hover:text-[#5e9241] font-semibold flex items-center gap-1 group transition-colors"
            >
              <span>Buka Halaman Panduan Lengkap</span>
              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default VideoTutorialSection;
