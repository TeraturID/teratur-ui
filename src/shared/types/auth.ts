// ─── AUTH & IDENTITY ─────────────────────────────────────────────────────────

import type { PlanCode } from "./common";
export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  jobTitle?: string | null;
  avatarUrl?: string | null;
  status?: string;
}

export interface Organization {
  id: string;
  name: string;
  country?: string;
  province?: string;
  city?: string;
  registerBusinessType?: string;
  acceptedTermsAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Outlet {
  id: string;
  organizationId?: string;
  name: string;
  businessType?: string;
  address?: string | null;
  city?: string | null;
  phone?: string | null;
  isActive?: boolean;
  deletedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Warehouse {
  id: string;
  organizationId?: string;
  outletId: string;
  name: string;
  code: string;
  isDefault: boolean;
  createdAt?: string;
}

export interface Subscription {
  planCode: PlanCode;
  status: 'active' | 'trialing' | 'past_due' | 'expired' | string;
  expiresAt?: string;
}

export interface SubscriptionDetails {
  planCode: PlanCode;
  status: string;
  outletLimit: number | null;
  trialEndsAt: string | null;
  currentPeriodEnd: string | null;
  features: {
    transfers: boolean;
    opname: boolean;
    waste: boolean;
    rop: boolean;
    aiDailyLimit: number;
    staffLimit: number | null;
    nettProfitIncludesOpex: boolean;
  };
}

export interface NotificationPreferences {
  lowStock: boolean;
  dailyReport: boolean;
  newTransaction: boolean;
  unpaidReminder: boolean;
}

export interface MeProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  jobTitle?: string | null;
  avatarUrl?: string | null;
  status: string;
  notificationPreferences: NotificationPreferences;
  activeSessionsCount: number;
}

export interface UserSession {
  id: string;
  organizationId?: string;
  organizationName?: string;
  userAgent?: string | null;
  ipAddress?: string | null;
  expiresAt?: string;
  createdAt?: string;
  [key: string]: unknown;
}

export interface LoginResponseData {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: User;
  organization: Organization;
  outlet: Outlet;
  subscription: Subscription;
}

export interface RegisterStartResponseData {
  registrationId: string;
  email: string;
  otpExpiresAt: string;
}

export interface VerifyOtpResponseData {
  onboardingToken: string;
  expiresIn: number;
}
