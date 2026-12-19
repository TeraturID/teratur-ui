import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { createIdempotencyKey, unwrap } from '@/shared/lib/apiResponse';
import type { OrderType, PaymentMethod, Sale } from '@/shared/types/api';

export interface SalesQueryParams {
  search?: string;
  paymentMethod?: PaymentMethod;
  orderType?: OrderType;
  status?: 'paid' | 'pending' | 'cancelled';
  from?: string;
  to?: string;
  page?: number;
  limit?: number;
}

export interface SaleItemPayload {
  productId: string;
  qty: number;
  unitPriceIdr?: number;
}

export interface CreateSalePayload {
  orderType: OrderType;
  paymentMethod: PaymentMethod;
  discountIdr?: number;
  taxIdr?: number;
  customerName?: string;
  cashierStaffId?: string;
  items: SaleItemPayload[];
  idempotencyKey?: string;
}

export const useSales = (params: SalesQueryParams = {}) => {
  const queryClient = useQueryClient();

  const salesQuery = useQuery({
    queryKey: ['sales', params],
    queryFn: async () => {
      const res = await apiClient.get('/sales', { params });
      return { data: unwrap<Sale[]>(res), meta: res.data.meta };
    },
    enabled: authStorage.isAuthenticated() && Boolean(authStorage.getActiveOutletId()),
    staleTime: 1000 * 60 * 2,
  });

  const createMutation = useMutation({
    mutationFn: async ({ idempotencyKey, ...payload }: CreateSalePayload) => {
      const res = await apiClient.post('/sales', payload, {
        headers: { 'Idempotency-Key': idempotencyKey || createIdempotencyKey() },
      });
      return unwrap<Sale>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sales'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      queryClient.invalidateQueries({ queryKey: ['reports'] });
      queryClient.invalidateQueries({ queryKey: ['shifts'] });
    },
  });

  const cancelMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await apiClient.post(`/sales/${id}/cancel`);
      return unwrap<Sale>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sales'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      queryClient.invalidateQueries({ queryKey: ['reports'] });
      queryClient.invalidateQueries({ queryKey: ['shifts'] });
    },
  });

  return {
    sales: salesQuery.data?.data || [],
    pagination: salesQuery.data?.meta,
    isLoading: salesQuery.isLoading,
    isError: salesQuery.isError,
    error: salesQuery.error,
    refetch: salesQuery.refetch,

    createSale: createMutation.mutateAsync,
    isCreatingSale: createMutation.isPending,
    cancelSale: cancelMutation.mutateAsync,
    isCancellingSale: cancelMutation.isPending,
  };
};

export const useSale = (id: string | null | undefined) =>
  useQuery({
    queryKey: ['sales', id],
    queryFn: async () => unwrap<Sale>(await apiClient.get(`/sales/${id}`)),
    enabled: Boolean(id) && authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 2,
  });
