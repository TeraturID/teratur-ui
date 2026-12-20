import type {
  MeProfile,
  NotificationPreferences,
  Organization,
  Outlet,
  SubscriptionDetails,
} from "@/shared/types/api";
import type { BisnisProfile, NotifSetting, UserProfile } from "@/features/profile/types";

export type OutletBusinessType =
  | "coffee_bakery"
  | "restaurant"
  | "warung"
  | "retail"
  | "catering"
  | "food_manufacture";

export const BUSINESS_TYPE_TO_API: Record<string, OutletBusinessType> = {
  "Coffee Shop & Bakery": "coffee_bakery",
  Restoran: "restaurant",
  "Warung Makan": "warung",
  "Toko Retail": "retail",
  Katering: "catering",
  "Manufaktur Makanan": "food_manufacture",
};

const BUSINESS_TYPE_TO_UI: Record<string, string> = {
  coffee_bakery: "Coffee Shop & Bakery",
  restaurant: "Restoran",
  warung: "Warung Makan",
  retail: "Toko Retail",
  catering: "Katering",
  food_manufacture: "Manufaktur Makanan",
  service: "Jasa / Layanan",
};

export const mapServerNotif = (prefs: NotificationPreferences): NotifSetting => ({
  stokMenurun: prefs.lowStock,
  laporanHarian: prefs.dailyReport,
  transaksiMasuk: prefs.newTransaction,
  pengingat: prefs.unpaidReminder,
});

export const buildUserProfile = (
  profile: MeProfile | undefined,
): UserProfile | null => {
  if (!profile) return null;
  return {
    namaLengkap: profile.fullName || "-",
    jabatan: profile.jobTitle || "-",
    email: profile.email || "-",
    noHP: profile.phone || "-",
    foto: profile.avatarUrl || null,
  };
};

const formatJoinDate = (value?: string | null): string => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("id-ID", { month: "long", year: "numeric" });
};

export const buildBisnisProfile = (
  currentOutlet: Outlet | undefined,
  organization: Organization | undefined,
  subscription: SubscriptionDetails | undefined,
): BisnisProfile | null => {
  if (!currentOutlet) return null;
  return {
    namaOutlet: currentOutlet.name || "-",
    jenisUsaha:
      BUSINESS_TYPE_TO_UI[currentOutlet.businessType || ""] ||
      BUSINESS_TYPE_TO_UI[organization?.registerBusinessType || ""] ||
      "-",
    alamat: currentOutlet.address || "-",
    kota: currentOutlet.city || organization?.city || "-",
    noTeleponOutlet: currentOutlet.phone || "-",
    bergabungSejak: formatJoinDate(
      currentOutlet.createdAt || organization?.createdAt,
    ),
    paket: subscription?.planCode ?? "starter",
  };
};

export const isValidationError = (error: unknown): boolean =>
  Boolean(error && typeof error === "object" && "errorFields" in error);
