import {
  useCallback,
  useEffect,
  useState,
  type RefObject,
} from "react";
import { useMediaQuery } from "@/shared/hooks/useMediaQuery";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

type NavigatorWithHints = Navigator & {
  connection?: NetworkInformationLike;
  deviceMemory?: number;
};

const canUseHeroVideo = () => {
  if (typeof window === "undefined") return false;
  if (!window.matchMedia("(min-width: 1024px)").matches) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  const navigatorWithHints = navigator as NavigatorWithHints;
  const connection = navigatorWithHints.connection;
  if (connection?.saveData) return false;
  if (
    connection?.effectiveType &&
    ["slow-2g", "2g"].includes(connection.effectiveType)
  ) {
    return false;
  }
  if (
    navigatorWithHints.deviceMemory !== undefined &&
    navigatorWithHints.deviceMemory <= 2
  ) {
    return false;
  }
  return true;
};

export const useHeroVideo = (
  active: boolean,
  videoRef: RefObject<HTMLVideoElement | null>,
) => {
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)",
  );
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!active || prefersReducedMotion || shouldLoad) return;
    if (!canUseHeroVideo()) return;

    let idleId: number | undefined;
    const start = () => {
      if (canUseHeroVideo()) setShouldLoad(true);
    };

    const timeoutId = window.setTimeout(() => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(start, { timeout: 1500 });
      } else {
        start();
      }
    }, 900);

    return () => {
      window.clearTimeout(timeoutId);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
    };
  }, [active, prefersReducedMotion, shouldLoad]);

  const videoEnabled =
    shouldLoad && !hasError && !prefersReducedMotion;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoEnabled) return;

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
  }, [active, videoEnabled, videoRef]);

  const markReady = useCallback(() => setIsReady(true), []);
  const markError = useCallback(() => setHasError(true), []);

  return {
    videoEnabled,
    isReady,
    markReady,
    markError,
  };
};
