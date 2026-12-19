import React from "react";
import { Play } from "lucide-react";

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
      className={`absolute inset-0 z-20 w-full h-full flex flex-col items-center justify-center bg-radial from-neutral-900/80 via-neutral-950/95 to-neutral-950 hover:bg-neutral-900/90 transition-all cursor-pointer group focus:outline-none p-4 sm:p-8 ${
        isActive ? "hidden pointer-events-none" : "flex"
      }`}
    >
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#84C163 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="absolute w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-[#84C163]/10 blur-3xl pointer-events-none group-hover:bg-[#84C163]/15 transition-all duration-700" />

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
  );
};
