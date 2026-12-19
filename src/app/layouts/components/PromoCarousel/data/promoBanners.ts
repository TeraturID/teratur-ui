import { Banner1, Banner2 } from "@/shared/assets";

export interface PromoBannerItem {
  id: number;
  image: string;
  alt: string;
  link?: string;
}

export const PROMO_BANNERS: PromoBannerItem[] = [
  {
    id: 1,
    image: Banner1,
    alt: "Dibuat untuk F&B Indonesia",
  },
  {
    id: 2,
    image: Banner2,
    alt: "Tumbuh Bersama UMKM",
  },
];
