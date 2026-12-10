import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '../api/client';
import { authStorage } from '../utils/authStorage';
import { createIdempotencyKey, unwrap } from './shared';
import type { OrderType, PaymentMethod, PosReceipt, Product, Sale, Shift } from '../types/api';

export interface PosMenuParams {
  search?: string;
  page?: number;
  limit?: number;
}

export interface PosSaleItemPayload {
  productId: string;
  qty: number;
  unitPriceIdr?: number;
}

export interface CreatePosSalePayload {
  orderType?: OrderType;
  paymentMethod: PaymentMethod;
  discountIdr?: number;
  taxIdr?: number;
  customerName?: string;
  cashierStaffId?: string;
  items: PosSaleItemPayload[];
  idempotencyKey?: string;
}

export const usePos = (params: PosMenuParams = {}) => {
  const queryClient = useQueryClient();

  const menuQuery = useQuery({
    queryKey: ['pos', 'menu', params],
    queryFn: async () => {
      const res = await apiClient.get('/pos/menu', { params });
      return { data: unwrap<Product[]>(res), meta: res.data.meta };
    },
    enabled: authStorage.isAuthenticated() && Boolean(authStorage.getActiveOutletId()),
    staleTime: 1000 * 60 * 3,
  });

  const activeShiftQuery = useQuery({
    queryKey: ['pos', 'active-shift'],
    queryFn: async () => unwrap<Shift | null>(await apiClient.get('/pos/active-shift')),
    enabled: authStorage.isAuthenticated() && Boolean(authStorage.getActiveOutletId()),
    staleTime: 1000 * 60,
  });

  const createSaleMutation = useMutation({
    mutationFn: async ({ idempotencyKey, ...payload }: CreatePosSalePayload) => {
      const res = await apiClient.post('/pos/sales', payload, {
        headers: { 'Idempotency-Key': idempotencyKey || createIdempotencyKey() },
      });
      return unwrap<Sale>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pos'] });
      queryClient.invalidateQueries({ queryKey: ['sales'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      queryClient.invalidateQueries({ queryKey: ['shifts'] });
      queryClient.invalidateQueries({ queryKey: ['reports'] });
    },
  });

  return {
    menu: menuQuery.data?.data || [],
    pagination: menuQuery.data?.meta,
    isLoadingMenu: menuQuery.isLoading,
    menuError: menuQuery.error,
    refetchMenu: menuQuery.refetch,

    activeShift: activeShiftQuery.data ?? null,
    isLoadingActiveShift: activeShiftQuery.isLoading,
    refetchActiveShift: activeShiftQuery.refetch,

    createPosSale: createSaleMutation.mutateAsync,
    isCreatingSale: createSaleMutation.isPending,
  };
};

export const usePosReceipt = (saleId: string | null | undefined) =>
  useQuery({
    queryKey: ['pos', 'receipt', saleId],
    queryFn: async () => unwrap<PosReceipt>(await apiClient.get(`/pos/receipt/${saleId}`)),
    enabled: Boolean(saleId) && authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 5,
  });
