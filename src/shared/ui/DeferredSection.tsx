import React, { Suspense, useCallback, useLayoutEffect, useState } from "react";
import { useInView } from "@/shared/hooks/useInView";

interface DeferredSectionProps {
  id?: string;
  eager?: boolean;
  minHeight?: string;
  placeholderClassName?: string;
  className?: string;
  children: React.ReactNode;
}

interface ReadyMarkerProps {
  onReady: () => void;
}

const ReadyMarker: React.FC<ReadyMarkerProps> = ({ onReady }) => {
  useLayoutEffect(() => {
    onReady();
  }, [onReady]);
  return null;
};

export const DeferredSection: React.FC<DeferredSectionProps> = ({
  id,
  eager = false,
  minHeight = "36rem",
  placeholderClassName = "bg-[#F6F6F6]",
  className = "",
  children,
}) => {
  const [ref, inView] = useInView<HTMLDivElement>({
    rootMargin: "480px 0px",
    once: true,
  });
  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => setReady(true), []);
  const shouldRender = eager || inView;

  return (
    <div
      ref={ref}
      id={id}
      data-deferred-section="true"
      data-deferred-ready={ready ? "true" : "false"}
      aria-busy={shouldRender && !ready}
      style={ready || shouldRender ? undefined : { minHeight }}
      className={className}
    >
      {shouldRender && (
        <Suspense
          fallback={
            <div
              aria-hidden="true"
              className={`w-full ${placeholderClassName}`}
              style={{ minHeight }}
            />
          }
        >
          <ReadyMarker onReady={markReady} />
          {children}
        </Suspense>
      )}
    </div>
  );
};
