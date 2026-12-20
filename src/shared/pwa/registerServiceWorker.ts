import { toast } from "sonner";

let reloadRequested = false;

const notifyUpdateAvailable = (worker: ServiceWorker): void => {
  if (!navigator.serviceWorker.controller) return;

  toast("Versi baru Teratur.id tersedia", {
    description: "Muat ulang untuk memakai pembaruan terbaru.",
    duration: Infinity,
    action: {
      label: "Muat Ulang",
      onClick: () => {
        reloadRequested = true;
        worker.postMessage({ type: "SKIP_WAITING" });
      },
    },
  });
};

export const registerServiceWorker = (): void => {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloadRequested) window.location.reload();
  });

  const register = (): void => {
    void navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .then((registration) => {
        if (registration.waiting) {
          notifyUpdateAvailable(registration.waiting);
        }

        registration.addEventListener("updatefound", () => {
          const worker = registration.installing;
          if (!worker) return;

          worker.addEventListener("statechange", () => {
            if (worker.state === "installed") {
              notifyUpdateAvailable(worker);
            }
          });
        });
      })
      .catch(() => undefined);
  };

  if (document.readyState === "complete") {
    register();
  } else {
    window.addEventListener("load", register, { once: true });
  }
};
