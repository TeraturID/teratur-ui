import React from "react";
import { Link } from "react-router-dom";
import type { NavGroup } from "./navLinks";

interface MegaMenuProps {
  group: NavGroup | null;
  isOpen: boolean;
  onNavigate: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({
  group,
  isOpen,
  onNavigate,
  onMouseEnter,
  onMouseLeave,
}) => (
  <div
    id="desktop-mega-menu"
    aria-hidden={!isOpen}
    inert={!isOpen}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
    className={`absolute inset-x-0 top-full hidden border-t border-[#0A0A0A]/[0.08] bg-white text-[#0A0A0A] shadow-[0_24px_60px_rgba(10, 10, 10,0.07)] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.4,0,1,1)] motion-reduce:transition-none lg:block ${
      isOpen
        ? "pointer-events-auto translate-y-0 opacity-100"
        : "pointer-events-none -translate-y-2 opacity-0"
    }`}
  >
    {group && (
      <nav
        aria-label={`Menu ${group.label}`}
        className="mx-auto max-h-[calc(100dvh-72px)] w-full max-w-[1440px] overflow-y-auto px-5 py-10 sm:px-8 lg:py-12 xl:px-10"
      >
        <div className="grid gap-10 xl:grid-cols-[minmax(0,20rem)_1fr] xl:gap-16">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#525252]">
              {group.label}
            </p>
            <p className="mt-4 max-w-sm font-display text-[1.55rem] font-medium leading-[1.15] tracking-[-0.035em] text-[#0A0A0A]">
              {group.summary}
            </p>
          </div>

          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {group.categories.map((category) => (
              <div key={category.label}>
                <p className="border-b border-[#0A0A0A]/10 pb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#525252]">
                  {category.label}
                </p>
                <ul className="mt-3 flex flex-col">
                  {category.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        onClick={onNavigate}
                        className="group/item block rounded-md py-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
                      >
                        <span className="flex items-baseline gap-2.5 font-display text-[1.4rem] font-normal leading-[1.2] tracking-[-0.03em] text-[#0A0A0A] transition-[transform,color] duration-200 group-hover/item:translate-x-1 group-hover/item:text-[#525252] motion-reduce:transform-none motion-reduce:transition-none">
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
                          <span className="mt-1 block max-w-xs text-[13px] leading-[1.5] text-[#525252]">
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
        </div>
      </nav>
    )}
  </div>
);
