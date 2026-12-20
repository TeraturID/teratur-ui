import { useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, PlayCircle } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { useInView } from "@/shared/hooks/useInView";
import { usePageVisible } from "@/shared/hooks/usePageVisible";
import { buildUnsplashSrcSet } from "@/shared/lib/image";
import { LazyImage } from "@/shared/ui/LazyImage";
import { useHeroVideo } from "@/features/public/hooks/useHeroVideo";

const HERO_VIDEO = "/Footage.mp4";
const HERO_POSTER =
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=85&w=1600&auto=format&fit=crop";

export const LandingHeroPrimary: React.FC = () => {
  const [heroRef, heroInView] = useInView<HTMLDivElement>({
    threshold: 0.01,
  });
  const pageVisible = usePageVisible();
  const videoRef = useRef<HTMLVideoElement>(null);
  const video = useHeroVideo(heroInView, videoRef);
  const showVideo = video.videoEnabled && video.isReady;

  return (
    <div
      ref={heroRef}
      data-motion-paused={!heroInView || !pageVisible}
      className="relative flex h-full min-h-svh flex-1 flex-col overflow-hidden bg-[#0A0A0A] text-white"
    >
      <LazyImage
        src={HERO_POSTER}
        srcSet={buildUnsplashSrcSet(HERO_POSTER, [640, 960, 1280, 1600])}
        sizes="100vw"
        width={1600}
        height={900}
        alt="Suasana operasional kafe dengan kasir dan pelanggan"
        loading="eager"
        fetchPriority="high"
        placeholderClassName="bg-[#1A1A1A]"
        fallbackClassName="bg-[#1A1A1A] text-white/55"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${
          showVideo ? "opacity-0" : "opacity-65"
        }`}
      />
      {video.videoEnabled && (
        <video
          ref={videoRef}
          onCanPlay={video.markReady}
          onPlaying={video.markReady}
          onError={video.markError}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${
            showVideo ? "opacity-65" : "opacity-0"
          }`}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10, 10, 10,0.78)_0%,rgba(10, 10, 10,0.28)_42%,rgba(10, 10, 10,0.92)_100%)]" />
      <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="public-container relative z-10 flex h-full flex-1 flex-col pb-24 pt-26 sm:pb-8 sm:pt-30">
        <div className="motion-hero motion-hero-1 flex items-center justify-between gap-4"></div>

        <div className="flex flex-1 flex-col justify-center py-6 sm:py-8">
          <h1 className="public-h1 max-w-5xl text-white">
            <span
              className="hero-line"
              style={{ "--line-delay": "40ms" } as CSSProperties}
            >
              <span>Kelola bisnis &amp;</span>
            </span>
            <span
              className="hero-line"
              style={{ "--line-delay": "150ms" } as CSSProperties}
            >
              <span>stok kasir</span>
            </span>
            <span
              className="hero-line text-[#48C92B]"
              style={{ "--line-delay": "260ms" } as CSSProperties}
            >
              <span>lebih teratur.</span>
            </span>
          </h1>

          <div className="mt-6 grid max-w-6xl gap-6 sm:mt-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <p className="motion-hero motion-hero-3 max-w-2xl text-[0.92rem] leading-relaxed text-white/75 sm:text-[1rem]">
                Otomatisasi resep HPP, pemotongan stok bahan baku per-gram
                real-time (Auto Deduction), Just In Time replenishment, hingga
                pencatatan Food Waste dalam satu sistem terpadu.
              </p>

              <div className="motion-hero motion-hero-4 mt-6 flex flex-wrap items-center gap-3">
                <Link to="/#simulasi" className="btn-site btn-site-primary">
                  Coba Simulator Kasir
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={ROUTES.TUTORIAL}
                  className="btn-site btn-site-outline-light"
                >
                  <PlayCircle className="h-4 w-4" />
                  <span>Lihat Video Panduan</span>
                </Link>
                <Link
                  to={ROUTES.AUTH.REGISTER}
                  className="site-link site-link-light ml-1"
                >
                  <span>Daftar Akun</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="motion-hero motion-hero-5 flex flex-col gap-3 border-t border-white/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="hero-mobile-trust text-[0.68rem] font-medium text-white/45 sm:text-[0.72rem]">
            Uji coba gratis 14 hari • Tanpa kartu kredit • Batalkan kapan saja
          </p>
          <div className="hero-mobile-scroll-cue flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-white/45"></div>
        </div>
      </div>
    </div>
  );
};
