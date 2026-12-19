import React from "react";
import { useVideoTutorialPlayer } from "@/features/public/hooks/useVideoTutorialPlayer";
import { VideoIdleScreen } from "./VideoIdleScreen";
import { VideoActiveStage } from "./VideoActiveStage";
import { VideoPlayerControls } from "./VideoPlayerControls";

export const VideoTutorialPlayer: React.FC = () => {
  const player = useVideoTutorialPlayer();

  return (
    <div
      id="video-rounded-box"
      className="relative w-full aspect-video rounded-[24px] sm:rounded-[32px] lg:rounded-[36px] bg-neutral-950 shadow-2xl shadow-black/25 overflow-hidden transition-colors duration-500 border border-neutral-800"
    >
      <VideoIdleScreen
        isActive={player.isActive}
        onActivate={player.activateVideoPlayer}
      />

      <div
        id="active-video-player"
        className={`${
          player.isActive ? "flex" : "hidden"
        } absolute inset-0 z-10 flex flex-col justify-between bg-neutral-950 text-white select-none`}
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
