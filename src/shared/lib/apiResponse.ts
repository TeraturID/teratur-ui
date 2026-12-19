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
