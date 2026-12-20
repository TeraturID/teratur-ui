import { useCallback, useEffect, useState, type RefObject } from "react";

export const useHeroVideo = (
  active: boolean,
  videoRef: RefObject<HTMLVideoElement | null>,
) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || hasError) return;

    const syncPlayback = () => {
      if (active && !document.hidden) {
        const playPromise = video.play();
        if (playPromise) playPromise.catch(() => undefined);
        return;
      }
      video.pause();
    };

    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    return () =>
      document.removeEventListener("visibilitychange", syncPlayback);
  }, [active, hasError, videoRef]);

  const markError = useCallback(() => setHasError(true), []);

  return {
    videoEnabled: !hasError,
    markError,
  };
};
