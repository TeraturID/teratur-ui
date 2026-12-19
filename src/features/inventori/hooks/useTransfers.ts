import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { createIdempotencyKey, unwrap } from '@/shared/lib/apiResponse';
import type { ItemType, StockTransfer, Uom } from '@/shared/types/api';

export interface TransferQueryParams {
  status?: 'in_transit' | 'completed' | 'cancelled';
  page?: number;
  limit?: number;
}

export interface TransferLinePayload {
  itemType: ItemType;
  itemId: string;
  qty: number;
  uom: Uom;
}

export interface CreateTransferPayload {
  fromWarehouseId: string;
  toWarehouseId: string;
  notes?: string;
  lines: TransferLinePayload[];
  idempotencyKey?: string;
}

export const useTransfers = (params: TransferQueryParams = {}) => {
  const queryClient = useQueryClient();

  const transfersQuery = useQuery({
    queryKey: ['transfers', params],
    queryFn: async () => {
      const res = await apiClient.get('/transfers', { params });
      return { data: unwrap<StockTransfer[]>(res), meta: res.data.meta };
    },
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 2,
  });

  const createMutation = useMutation({
    mutationFn: async ({ idempotencyKey, ...payload }: CreateTransferPayload) => {
      const res = await apiClient.post('/transfers', payload, {
        headers: { 'Idempotency-Key': idempotencyKey || createIdempotencyKey() },
      });
      return unwrap<StockTransfer>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transfers'] });
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
    },
  });

  const receiveMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await apiClient.post(`/transfers/${id}/receive`);
      return unwrap<StockTransfer>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transfers'] });
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
    },
  });

  const cancelMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await apiClient.post(`/transfers/${id}/cancel`);
      return unwrap<StockTransfer>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transfers'] });
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
    },
  });

  return {
    transfers: transfersQuery.data?.data || [],
    pagination: transfersQuery.data?.meta,
    isLoading: transfersQuery.isLoading,
    isLoadingTransfers: transfersQuery.isLoading,
    error: transfersQuery.error,
    refetch: transfersQuery.refetch,
    createTransfer: createMutation.mutateAsync,
    isCreatingTransfer: createMutation.isPending,
    receiveTransfer: receiveMutation.mutateAsync,
    isReceivingTransfer: receiveMutation.isPending,
    cancelTransfer: cancelMutation.mutateAsync,
    isCancellingTransfer: cancelMutation.isPending,
  };
};

export const useTransfer = (id: string | null | undefined) =>
  useQuery({
    queryKey: ['transfers', id],
    queryFn: async () => unwrap<StockTransfer>(await apiClient.get(`/transfers/${id}`)),
    enabled: Boolean(id) && authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 2,
  });
