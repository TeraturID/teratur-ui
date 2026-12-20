import React from "react";
import { Play } from "lucide-react";
import { buildUnsplashSrcSet } from "@/shared/lib/image";
import { LazyImage } from "@/shared/ui/LazyImage";

const VIDEO_POSTER =
  "https://images.unsplash.com/photo-1586880244406-556ebe35f282?q=80&w=1200&auto=format&fit=crop";

interface VideoIdleScreenProps {
  isActive: boolean;
  onActivate: () => void;
}

export const VideoIdleScreen: React.FC<VideoIdleScreenProps> = ({
  isActive,
  onActivate,
}) => {
  return (
    <button
      id="idle-play-trigger"
      onClick={onActivate}
      aria-label="Putar Video Tutorial"
      className={`group absolute inset-0 z-20 flex h-full w-full cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#0A0A0A] p-4 transition-all focus:outline-none sm:p-8 ${
        isActive ? "pointer-events-none hidden" : "flex"
      }`}
    >
      <LazyImage
        src={VIDEO_POSTER}
        srcSet={buildUnsplashSrcSet(VIDEO_POSTER, [480, 900, 1200])}
        sizes="(min-width: 1024px) 900px, 92vw"
        width={1200}
        height={675}
        alt=""
        loading="lazy"
        placeholderClassName="bg-[#1A1A1A]"
        fallbackClassName="bg-[#1A1A1A]"
        className="absolute inset-0 h-full w-full object-cover opacity-30 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/75 to-[#0A0A0A]/35" />
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#48C92B 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div
        id="idle-play-triangle"
        className="relative mb-4 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 sm:mb-6"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0A0A0A] shadow-xl shadow-[#0A0A0A]/30 transition-all group-hover:bg-[#48C92B] sm:h-20 sm:w-20 md:h-24 md:w-24">
          <Play className="ml-1 h-7 w-7 fill-current sm:h-9 sm:w-9 md:h-11 md:w-11" />
        </div>
        <span className="pointer-events-none absolute -inset-2 animate-pulse rounded-full border border-white/25 group-hover:border-[#48C92B]/60" />
      </div>

      <span className="relative rounded-full border border-white/15 bg-[#0A0A0A]/35 px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/80 backdrop-blur-sm">
        Video Tutorial Interaktif
      </span>
    </button>
  );
};
