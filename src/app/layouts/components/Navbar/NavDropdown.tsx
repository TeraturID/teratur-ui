import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { NavGroup } from "./navLinks";

interface NavDropdownProps {
  group: NavGroup;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onScheduleClose: () => void;
}

export const NavDropdown: React.FC<NavDropdownProps> = ({
  group,
  isOpen,
  onOpen,
  onClose,
  onScheduleClose,
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isWide = group.items.length > 3;

  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      onScheduleClose();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Escape") return;
    onClose();
    buttonRef.current?.focus();
  };

  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onScheduleClose}
      onFocus={onOpen}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={() => (isOpen ? onClose() : onOpen())}
        className="flex items-center gap-1 rounded-lg px-3 py-2 text-[0.82rem] font-medium tracking-[-0.005em] transition-colors duration-200 hover:text-[#006aff]"
      >
        {group.label}
        <ChevronDown
          className={`h-3.5 w-3.5 opacity-60 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <div
        className={`absolute left-1/2 top-full -translate-x-1/2 pt-2.5 transition-[opacity,visibility] duration-200 ${
          isOpen
            ? "visible opacity-100"
            : "invisible opacity-0 pointer-events-none"
        }`}
      >
        <div
          className={`origin-top rounded-2xl border border-black/10 bg-white p-2.5 text-[#030303] shadow-[0_28px_70px_rgba(0,0,0,0.16)] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isWide ? "w-[34rem]" : "w-[23rem]"
          } ${isOpen ? "translate-y-0 scale-100 opacity-100" : "-translate-y-2 scale-[0.97] opacity-0"}`}
        >
          <div className={isWide ? "grid grid-cols-2 gap-0.5" : "grid gap-0.5"}>
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={onClose}
                  className="group/item flex items-start gap-3 rounded-xl p-3 transition-colors duration-200 hover:bg-[#f7f6f5] focus-visible:bg-[#f7f6f5]"
                >
                  {Icon && (
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#006aff]/[0.08] text-[#006aff]">
                      <Icon className="h-4 w-4" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-[0.84rem] font-semibold leading-tight">
                      {item.label}
                      {item.live && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#84c163]" />
                      )}
                    </span>
                    {item.description && (
                      <span className="mt-1 block text-[0.72rem] leading-snug text-[#737373]">
                        {item.description}
                      </span>
                    )}
                  </span>
                  <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#030303] opacity-0 transition-[opacity,transform] duration-300 group-hover/item:translate-x-0.5 group-hover/item:opacity-100" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
