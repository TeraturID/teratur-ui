import React from "react";
import { useInView } from "@/shared/hooks/useInView";
import { useVideoTutorialPlayer } from "@/features/public/hooks/useVideoTutorialPlayer";
import { VideoIdleScreen } from "./VideoIdleScreen";
import { VideoActiveStage } from "./VideoActiveStage";
import { VideoPlayerControls } from "./VideoPlayerControls";

export const VideoTutorialPlayer: React.FC = () => {
  const [containerRef, inView] = useInView<HTMLDivElement>({
    rootMargin: "120px 0px",
    threshold: 0.05,
  });
  const player = useVideoTutorialPlayer(inView);

  return (
    <div
      ref={containerRef}
      data-motion-paused={!inView}
      id="video-rounded-box"
      className="relative aspect-video w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0A0A0A] shadow-[0_30px_70px_rgba(10, 10, 10,0.45)] transition-colors duration-500 sm:rounded-[2rem]"
    >
      <VideoIdleScreen
        isActive={player.isActive}
        onActivate={player.activateVideoPlayer}
      />

      <div
        id="active-video-player"
        className={`${
          player.isActive ? "flex" : "hidden"
        } absolute inset-0 z-10 flex flex-col justify-between bg-[#0A0A0A] text-white select-none`}
      >
        <VideoActiveStage
          isPlaying={player.isPlaying}
          currentChapter={player.currentChapter}
          onReset={player.resetToWireframeIdle}
        />
        <VideoPlayerControls player={player} />
      </div>
    </div>
  );
};
