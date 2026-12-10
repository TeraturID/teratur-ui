import React, { useState, useRef } from "react";

const Niche: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 3;
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const goToSlide = (index: number) => {
    if (index >= 0 && index < totalSlides) {
      setCurrentSlide(index);
    }
  };

  const prevSlide = () => {
    goToSlide(currentSlide - 1);
  };

  const nextSlide = () => {
    goToSlide(currentSlide + 1);
  };

  // Touch events untuk swipe di mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    // Biarkan default
    e;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section
      id="niche"
      className="min-h-screen w-full snap-start snap-always relative overflow-hidden group bg-softbg"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div
        id="niche-slider-container"
        className="w-full h-full flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {/* Slide 1: Coffee Shop */}
        <div className="w-full h-full flex-shrink-0 relative min-h-screen">
          <img
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2000&auto=format&fit=crop"
            className="absolute inset-0 w-full h-full object-cover object-center z-0"
            alt="Coffee Shop"
          />
          <div className="absolute inset-0 bg-white/90 md:bg-white/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-white lg:via-white/90 lg:to-transparent backdrop-blur-[2px] z-10" />
          <div className="absolute inset-0 z-20 flex items-center px-4 sm:px-6 md:px-12 lg:px-24 py-12 md:py-0 pb-20 sm:pb-24">
            <div className="max-w-xl w-full">
              <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
                <span className="w-6 sm:w-8 h-[2px] bg-primary" />
                <span className="text-primary text-[10px] sm:text-sm font-bold tracking-widest uppercase">
                  Solusi Bisnis
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-textdark mb-4 sm:mb-6 leading-tight">
                Coffee Shop
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-textdark/80 mb-6 sm:mb-8 leading-relaxed">
                Kelola pesanan kustom, variasi susu, dan tambahan sirup dengan
                antarmuka yang intuitif. Percepat layanan tanpa mengorbankan
                ketelitian untuk senyum pelanggan di pagi hari.
              </p>
              <ul className="space-y-3 sm:space-y-4 font-medium text-textdark">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-cyan-100 flex items-center justify-center text-primary flex-shrink-0">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  Cetak stiker cup otomatis
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-cyan-100 flex items-center justify-center text-primary flex-shrink-0">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  Resep minuman presisi & potong stok
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Slide 2: Artisan Bakery */}
        <div className="w-full h-full flex-shrink-0 relative min-h-screen">
          <img
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2000&auto=format&fit=crop"
            className="absolute inset-0 w-full h-full object-cover object-center z-0"
            alt="Artisan Bakery"
          />
          <div className="absolute inset-0 bg-white/90 md:bg-white/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-white lg:via-white/90 lg:to-transparent backdrop-blur-[2px] z-10" />
          <div className="absolute inset-0 z-20 flex items-center px-4 sm:px-6 md:px-12 lg:px-24 py-12 md:py-0 pb-20 sm:pb-24">
            <div className="max-w-xl w-full">
              <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
                <span className="w-6 sm:w-8 h-[2px] bg-secondary" />
                <span className="text-secondary text-[10px] sm:text-sm font-bold tracking-widest uppercase">
                  Solusi Bisnis
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-textdark mb-4 sm:mb-6 leading-tight">
                Artisan Bakery
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-textdark/80 mb-6 sm:mb-8 leading-relaxed">
                Dari adonan hingga roti hangat. Pantau sisa stok harian dengan
                mudah dan kelola pesanan pre-order secara rapi dalam satu layar
                yang menenangkan.
              </p>
              <ul className="space-y-3 sm:space-y-4 font-medium text-textdark">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-green-100 flex items-center justify-center text-secondary flex-shrink-0">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  Manajemen Pre-Order & DP Terjadwal
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-green-100 flex items-center justify-center text-secondary flex-shrink-0">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  Laporan barang sisa (Waste management)
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Slide 3: Fine Dining */}
        <div className="w-full h-full flex-shrink-0 relative min-h-screen">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000&auto=format&fit=crop"
            className="absolute inset-0 w-full h-full object-cover object-center z-0"
            alt="Fine Dining"
          />
          <div className="absolute inset-0 bg-white/90 md:bg-white/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-white lg:via-white/90 lg:to-transparent backdrop-blur-[2px] z-10" />
          <div className="absolute inset-0 z-20 flex items-center px-4 sm:px-6 md:px-12 lg:px-24 py-12 md:py-0 pb-20 sm:pb-24">
            <div className="max-w-xl w-full">
              <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
                <span className="w-6 sm:w-8 h-[2px] bg-primary" />
                <span className="text-primary text-[10px] sm:text-sm font-bold tracking-widest uppercase">
                  Solusi Bisnis
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-textdark mb-4 sm:mb-6 leading-tight">
                Fine Dining
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-textdark/80 mb-6 sm:mb-8 leading-relaxed">
                Berikan pengalaman makan malam yang tak terlupakan. Manajemen
                tata letak meja interaktif dan pemisahan tagihan (split bill)
                menjadi sangat elegan dan mudah.
              </p>
              <ul className="space-y-3 sm:space-y-4 font-medium text-textdark">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-cyan-100 flex items-center justify-center text-primary flex-shrink-0">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  Table Management Visual
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-cyan-100 flex items-center justify-center text-primary flex-shrink-0">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  Kitchen display integrasi waktu nyata
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Buttons + Dots — placed at bottom center */}
      <div className="absolute bottom-8 sm:bottom-12 lg:bottom-16 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4 sm:gap-6">
        <button
          onClick={prevSlide}
          className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30 transition duration-300 shadow-lg hover:scale-105"
          aria-label="Previous slide"
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {/* Dots */}
        <div className="flex space-x-3">
          {[0, 1, 2].map((index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? "w-6 sm:w-8 h-2.5 bg-primary"
                  : "w-2.5 sm:w-3 h-2.5 bg-slate-300 hover:bg-slate-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-primary/30 backdrop-blur-md border border-white/30 text-white hover:bg-primary/50 transition duration-300 shadow-lg shadow-primary/20 hover:scale-105"
          aria-label="Next slide"
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Niche;
