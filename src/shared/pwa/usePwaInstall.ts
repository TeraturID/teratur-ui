import { useCallback, useState, useSyncExternalStore } from "react";
import { toast } from "sonner";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
  prompt: () => Promise<void>;
}

export type PwaInstallStatus =
  | "installed"
  | "prompt"
  | "ios"
  | "unavailable";

let deferredPrompt: BeforeInstallPromptEvent | null = null;
let installedDuringSession = false;
const listeners = new Set<() => void>();
const isBrowser = typeof window !== "undefined";

const emitChange = (): void => {
  listeners.forEach((listener) => listener());
};

const isStandalone = (): boolean => {
  if (!isBrowser) return false;
  const navigatorWithStandalone = navigator as Navigator & {
    standalone?: boolean;
  };
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    navigatorWithStandalone.standalone === true
  );
};

const isIosDevice = (): boolean => {
  if (!isBrowser) return false;
  return (
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
};

if (isBrowser) {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event as BeforeInstallPromptEvent;
    emitChange();
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    installedDuringSession = true;
    emitChange();
  });
}

const subscribe = (listener: () => void): (() => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const getStatus = (): PwaInstallStatus => {
  if (installedDuringSession || isStandalone()) return "installed";
  if (deferredPrompt) return "prompt";
  if (isIosDevice()) return "ios";
  return "unavailable";
};

export const usePwaInstall = () => {
  const status = useSyncExternalStore(
    subscribe,
    getStatus,
    () => "unavailable" as const,
  );
  const [isInstalling, setIsInstalling] = useState(false);

  const install = useCallback(async () => {
    if (isInstalling) return;

    if (deferredPrompt) {
      const promptEvent = deferredPrompt;
      deferredPrompt = null;
      setIsInstalling(true);

      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice.outcome === "accepted") {
          installedDuringSession = true;
        }
      } catch {
        // Browser menolak prompt; pengguna tetap dapat memasang lewat menu browser.
      } finally {
        setIsInstalling(false);
        emitChange();
      }
      return;
    }

    if (isIosDevice() && !isStandalone()) {
      toast("Pasang Teratur.id di iPhone", {
        description:
          "Ketuk ikon Bagikan (Share), lalu pilih Tambah ke Layar Utama.",
        duration: 9000,
      });
    }
  }, [isInstalling]);

  return {
    status,
    canInstall: status === "prompt" || status === "ios",
    isInstalling,
    install,
  };
};
