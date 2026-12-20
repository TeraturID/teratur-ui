import React from "react";
import { Link } from "react-router-dom";
import type { NavGroup } from "./navLinks";

interface MobileNavSubmenuProps {
  group: NavGroup;
  onBack: () => void;
  onNavigate: () => void;
}

export const MobileNavSubmenu: React.FC<MobileNavSubmenuProps> = ({
  group,
  onBack,
  onNavigate,
}) => (
  <nav aria-label={`Menu ${group.label}`}>
    <button
      id="mobile-menu-back"
      type="button"
      onClick={onBack}
      className="inline-flex items-center gap-2 rounded-md py-2 text-[13px] font-medium text-[#525252] transition-colors hover:text-[#0A0A0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
    >
      <span
        aria-hidden="true"
        className="h-[6px] w-[6px] rotate-45 border-b border-l border-current"
      />
      Kembali
    </button>

    <h2 className="mt-4 font-display text-[1.9rem] font-medium leading-[1.05] tracking-[-0.04em]">
      {group.label}
    </h2>
    <p className="mt-2 text-[13px] leading-[1.55] text-[#525252]">
      {group.summary}
    </p>

    <div className="mt-8 space-y-7">
      {group.categories.map((category) => (
        <div key={category.label}>
          <p className="border-b border-[#0A0A0A]/10 pb-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#525252]">
            {category.label}
          </p>
          <ul className="mt-2">
            {category.items.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  onClick={onNavigate}
                  className="block rounded-md py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
                >
                  <span className="flex items-center gap-2.5 text-[1.15rem] font-medium leading-[1.25] tracking-[-0.02em]">
                    {item.label}
                    {item.live && (
                      <span className="inline-flex items-center gap-1.5 self-center text-[10px] font-medium uppercase tracking-[0.12em] text-[#1D7F0E]">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#48C92B]"
                        />
                        Live
                      </span>
                    )}
                  </span>
                  {item.description && (
                    <span className="mt-1 block text-[13px] leading-[1.5] text-[#525252]">
                      {item.description}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </nav>
);
