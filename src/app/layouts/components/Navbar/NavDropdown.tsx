import React from "react";
import type { NavGroup } from "./navLinks";

interface NavDropdownProps {
  group: NavGroup;
  isOpen: boolean;
  dimmed: boolean;
  onOpen: (focusFirst?: boolean) => void;
  onClose: () => void;
  triggerRef: (node: HTMLButtonElement | null) => void;
}

export const NavDropdown: React.FC<NavDropdownProps> = ({
  group,
  isOpen,
  dimmed,
  onOpen,
  onClose,
  triggerRef,
}) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      onOpen(true);
      return;
    }
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      onClose();
    }
  };

  return (
    <div className="relative" onMouseEnter={() => onOpen()}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-controls="desktop-mega-menu"
        onClick={() => (isOpen ? onClose() : onOpen())}
        onKeyDown={handleKeyDown}
        className={`inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-[15px] leading-[1.4] tracking-[-0.005em] transition-opacity duration-200 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current motion-reduce:transition-none ${
          isOpen
            ? "opacity-100"
            : dimmed
              ? "opacity-45"
              : "opacity-100 hover:opacity-60"
        }`}
      >
        {group.label}
        <span
          aria-hidden="true"
          className={`h-[6px] w-[6px] rotate-45 border-b border-r border-current transition-transform duration-200 motion-reduce:transition-none ${
            isOpen ? "-rotate-[135deg]" : ""
          }`}
        />
      </button>
    </div>
  );
};
