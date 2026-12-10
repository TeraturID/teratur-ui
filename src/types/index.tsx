// src/types/index.ts
export interface NavbarProps {}

export interface HeroProps {}

export interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: string;
}

export interface TestimonialCardProps {
  rating: number;
  quote: string;
  initials: string;
  name: string;
  role: string;
  delay: string;
}

export interface DemoFormData {
  nama: string;
  namaLengkap: string;
  wa: string;
  email: string;
  bisnis: string;
  bidang: string;
  peran: string;
  karyawan: string;
  kebutuhan: string;
  setuju: boolean;
}
