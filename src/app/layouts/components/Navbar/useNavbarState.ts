import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type RefObject,
} from "react";
import { ROUTES } from "@/shared/constants/routes";
import { useIsScrolled } from "@/shared/hooks/useIsScrolled";
import type { NavGroup } from "./navLinks";

const CLOSE_DELAY = 140;
const MEGA_MENU_ID = "desktop-mega-menu";

export const useNavbarState = (
  pathname: string,
  headerRef: RefObject<HTMLElement | null>,
) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [megaGroup, setMegaGroup] = useState<NavGroup | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const closeTimer = useRef<number | null>(null);
  const isScrolled = useIsScrolled();

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const closeDropdown = useCallback(() => {
    clearCloseTimer();
    setOpenMenu(null);
  }, [clearCloseTimer]);

  const openDropdown = useCallback(
    (group: NavGroup, focusFirst = false) => {
      clearCloseTimer();
      setMegaGroup(group);
      setOpenMenu(group.label);
      if (!focusFirst) return;
      requestAnimationFrame(() => {
        document
          .querySelector<HTMLElement>(`#${MEGA_MENU_ID} a[href]`)
          ?.focus();
      });
    },
    [clearCloseTimer],
  );

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(
      () => setOpenMenu(null),
      CLOSE_DELAY,
    );
  }, [clearCloseTimer]);

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  const toggleMobileMenu = useCallback(() => {
    closeDropdown();
    setMobileMenuOpen((previous) => !previous);
  }, [closeDropdown]);

  const closeAllMenus = useCallback(() => {
    closeDropdown();
    closeMobileMenu();
  }, [closeDropdown, closeMobileMenu]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  useEffect(
    () => () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!openMenu) return;
    const label = openMenu;
    const handlePointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) closeDropdown();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      closeDropdown();
      requestAnimationFrame(() => triggerRefs.current[label]?.focus());
    };
    const handleDismiss = () => closeDropdown();

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleDismiss, { passive: true });
    window.addEventListener("resize", handleDismiss);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleDismiss);
      window.removeEventListener("resize", handleDismiss);
    };
  }, [openMenu, closeDropdown, headerRef]);

  const registerTrigger = useCallback(
    (label: string, node: HTMLButtonElement | null) => {
      triggerRefs.current[label] = node;
    },
    [],
  );

  const handleHeaderBlur = useCallback(
    (event: FocusEvent<HTMLElement>) => {
      if (!openMenu) return;
      const nextFocus = event.relatedTarget as Node | null;
      if (nextFocus && !event.currentTarget.contains(nextFocus)) {
        closeDropdown();
      }
    },
    [openMenu, closeDropdown],
  );

  const isTransparent =
    pathname === ROUTES.LANDING &&
    !isScrolled &&
    !mobileMenuOpen &&
    !openMenu;

  return {
    isScrolled,
    isTransparent,
    mobileMenuOpen,
    openMenu,
    megaGroup,
    registerTrigger,
    openDropdown,
    closeDropdown,
    scheduleClose,
    clearCloseTimer,
    closeMobileMenu,
    toggleMobileMenu,
    closeAllMenus,
    handleHeaderBlur,
  };
};
