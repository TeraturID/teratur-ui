import type { User, Organization, Outlet, Subscription, LoginResponseData } from '@/shared/types/api';

const KEYS = {
  TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  ACTIVE_OUTLET_ID: 'active_outlet_id',
  USER: 'auth_user',
  ORGANIZATION: 'auth_org',
  OUTLET: 'auth_outlet',
  SUBSCRIPTION: 'auth_subscription',
};

export const authStorage = {
  getToken(): string | null {
    return localStorage.getItem(KEYS.TOKEN);
  },

  getRefreshToken(): string | null {
    return localStorage.getItem(KEYS.REFRESH_TOKEN);
  },

  getActiveOutletId(): string | null {
    return localStorage.getItem(KEYS.ACTIVE_OUTLET_ID);
  },

  setActiveOutletId(outletId: string): void {
    localStorage.setItem(KEYS.ACTIVE_OUTLET_ID, outletId);
  },

  getUser(): User | null {
    const raw = localStorage.getItem(KEYS.USER);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  getOutlet(): Outlet | null {
    const raw = localStorage.getItem(KEYS.OUTLET);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  getOrganization(): Organization | null {
    const raw = localStorage.getItem(KEYS.ORGANIZATION);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  getSubscription(): Subscription | null {
    const raw = localStorage.getItem(KEYS.SUBSCRIPTION);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  saveAuthSession(data: LoginResponseData): void {
    localStorage.setItem(KEYS.TOKEN, data.accessToken);
    localStorage.setItem(KEYS.REFRESH_TOKEN, data.refreshToken);
    if (data.outlet?.id) {
      localStorage.setItem(KEYS.ACTIVE_OUTLET_ID, data.outlet.id);
    }
    localStorage.setItem(KEYS.USER, JSON.stringify(data.user));
    localStorage.setItem(KEYS.ORGANIZATION, JSON.stringify(data.organization));
    localStorage.setItem(KEYS.OUTLET, JSON.stringify(data.outlet));
    localStorage.setItem(KEYS.SUBSCRIPTION, JSON.stringify(data.subscription));
  },

  updateTokens(accessToken: string, refreshToken?: string): void {
    localStorage.setItem(KEYS.TOKEN, accessToken);
    if (refreshToken) {
      localStorage.setItem(KEYS.REFRESH_TOKEN, refreshToken);
    }
  },

  clearAuthSession(): void {
    localStorage.removeItem(KEYS.TOKEN);
    localStorage.removeItem(KEYS.REFRESH_TOKEN);
    localStorage.removeItem(KEYS.ACTIVE_OUTLET_ID);
    localStorage.removeItem(KEYS.USER);
    localStorage.removeItem(KEYS.ORGANIZATION);
    localStorage.removeItem(KEYS.OUTLET);
    localStorage.removeItem(KEYS.SUBSCRIPTION);
  },

  isAuthenticated(): boolean {
    return Boolean(localStorage.getItem(KEYS.TOKEN));
  },
};
