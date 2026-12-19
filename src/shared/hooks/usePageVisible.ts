import { useEffect, useState } from "react";

const isDocumentVisible = () =>
  typeof document === "undefined" ? true : !document.hidden;

export const usePageVisible = () => {
  const [visible, setVisible] = useState(isDocumentVisible);

  useEffect(() => {
    const handleVisibility = () => setVisible(isDocumentVisible());
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  return visible;
};
