import { ROUTES } from "@/shared/constants/routes";

export interface NavLinkItem {
  label: string;
  to: string;
  live?: boolean;
  desktopOnly?: boolean;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Feature", to: "/#master" },
  { label: "Simulasi Kasir", to: "/#simulasi", live: true },
  { label: "Laporan", to: "/#laporan" },
  // { label: "POS", to: ROUTES.POS, desktopOnly: true },
  { label: "Harga", to: "/#pricing" },
  { label: "Tutorial", to: ROUTES.TUTORIAL },
  { label: "Blog", to: ROUTES.BLOG },
  { label: "Bantuan", to: ROUTES.BANTUAN },
  { label: "Kontak", to: ROUTES.KONTAK, desktopOnly: true },
];
