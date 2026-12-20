import type { AxiosResponse } from 'axios';
import type { ApiResponse } from '@/shared/types/api';

export const unwrap = <T>(res: AxiosResponse<ApiResponse<T>>): T => res.data.data;

export const unwrapPage = <T>(
  res: AxiosResponse<ApiResponse<T[]>>
): { data: T[]; meta?: ApiResponse<T[]>['meta'] } => ({
  data: res.data.data,
  meta: res.data.meta,
});

export const createIdempotencyKey = (): string => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

interface ApiErrorShape {
  response?: {
    data?: {
      error?: {
        message?: string;
        details?: Array<{ message?: string }>;
      };
    };
  };
  message?: string;
}

export const getApiErrorMessage = (
  error: unknown,
  fallback = 'Terjadi kesalahan. Silakan coba lagi.'
): string => {
  const err = error as ApiErrorShape | null | undefined;
  const apiError = err?.response?.data?.error;
  const detail = apiError?.details?.[0]?.message;
  if (detail) return detail;
  if (apiError?.message) return apiError.message;
  if (err?.message) return err.message;
  return fallback;
};
