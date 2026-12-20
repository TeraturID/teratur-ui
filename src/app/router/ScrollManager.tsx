import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { getScrollBehavior } from "@/shared/lib/scroll";

const HASH_SCROLL_DELAY_MS = 100;
const HASH_SCROLL_RETRY_MS = 50;
const HASH_SCROLL_MAX_RETRIES = 100;

const isTargetReady = (target: HTMLElement) => {
  const sections = document.querySelectorAll<HTMLElement>(
    '[data-deferred-section="true"]',
  );
  for (const section of sections) {
    const mustBeReady =
      (section.compareDocumentPosition(target) &
        Node.DOCUMENT_POSITION_FOLLOWING) !==
      0;
    if (mustBeReady && section.dataset.deferredReady !== "true") {
      return false;
    }
  }
  return true;
};

const getHashTargetId = (hash: string): string => {
  const rawId = hash.replace(/^#/, "");
  try {
    return decodeURIComponent(rawId);
  } catch {
    return rawId;
  }
};

export const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const previousPathnameRef = useRef<string | null>(null);

  useLayoutEffect(() => {
    const previousPathname = previousPathnameRef.current;
    previousPathnameRef.current = pathname;
    const isNewPage =
      previousPathname !== null && previousPathname !== pathname;

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }

    if (isNewPage) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    const targetId = getHashTargetId(hash);
    if (!targetId) return;

    let cancelled = false;
    let retries = 0;
    let retryTimer: number | undefined;

    const tryScroll = () => {
      if (cancelled) return;
      const target = document.getElementById(targetId);
      if (target && isTargetReady(target)) {
        target.scrollIntoView({
          behavior: getScrollBehavior(),
          block: "start",
        });
        return;
      }
      if (retries < HASH_SCROLL_MAX_RETRIES) {
        retries += 1;
        retryTimer = window.setTimeout(tryScroll, HASH_SCROLL_RETRY_MS);
      }
    };

    const firstAttemptTimer = window.setTimeout(
      tryScroll,
      HASH_SCROLL_DELAY_MS,
    );

    return () => {
      cancelled = true;
      window.clearTimeout(firstAttemptTimer);
      if (retryTimer !== undefined) {
        window.clearTimeout(retryTimer);
      }
    };
  }, [pathname, hash, key]);

  return null;
};
