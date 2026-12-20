import React from "react";
import { Download, LoaderCircle } from "lucide-react";
import { usePwaInstall } from "./usePwaInstall";

type PwaInstallButtonVariant = "footer" | "icon" | "mobile";

interface PwaInstallButtonProps {
  variant?: PwaInstallButtonVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<PwaInstallButtonVariant, string> = {
  footer:
    "inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[0.72rem] font-medium text-white/75 transition-colors duration-200 hover:border-[#48C92B]/50 hover:bg-[#48C92B]/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48C92B] disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none",
  icon: "inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F6F6] text-[#525252] transition-colors duration-200 hover:bg-[#EBF3FF] hover:text-[#0066FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none",
  mobile:
    "inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#E2E2E2] bg-white text-[14px] font-medium text-[#0A0A0A] transition-colors duration-200 hover:border-[#0066FF]/40 hover:bg-[#EBF3FF] hover:text-[#0066FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none",
};

export const PwaInstallButton: React.FC<PwaInstallButtonProps> = ({
  variant = "footer",
  className = "",
}) => {
  const { canInstall, isInstalling, install } = usePwaInstall();

  if (!canInstall) return null;

  const isIcon = variant === "icon";
  const label = isInstalling ? "Menyiapkan..." : "Instal Aplikasi";

  return (
    <button
      type="button"
      onClick={() => void install()}
      disabled={isInstalling}
      aria-label={isIcon ? label : undefined}
      title={isIcon ? label : undefined}
      className={`${VARIANT_CLASSES[variant]} ${className}`}
    >
      {isInstalling ? (
        <LoaderCircle
          className="h-3.5 w-3.5 animate-spin motion-reduce:animate-none"
          aria-hidden="true"
        />
      ) : (
        <Download className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      {!isIcon && <span>{label}</span>}
    </button>
  );
};
