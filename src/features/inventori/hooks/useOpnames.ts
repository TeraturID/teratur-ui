import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { unwrap } from '@/shared/lib/apiResponse';
import type { ItemType, StockOpname, Uom } from '@/shared/types/api';

export interface OpnameQueryParams {
  page?: number;
  limit?: number;
}

export interface CreateOpnamePayload {
  warehouseId?: string;
  itemType: ItemType;
  itemId: string;
  physicalQty: number;
  uom: Uom;
  notes?: string;
}

export const useOpnames = (params: OpnameQueryParams = {}) => {
  const queryClient = useQueryClient();

  const opnamesQuery = useQuery({
    queryKey: ['opnames', params],
    queryFn: async () => {
      const res = await apiClient.get('/opnames', { params });
      return { data: unwrap<StockOpname[]>(res), meta: res.data.meta };
    },
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 2,
  });

  const createMutation = useMutation({
    mutationFn: async (payload: CreateOpnamePayload) => {
      const res = await apiClient.post('/opnames', payload);
      return unwrap<StockOpname>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['opnames'] });
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
    },
  });

  const approveMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await apiClient.post(`/opnames/${id}/approve`);
      return unwrap<StockOpname>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['opnames'] });
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });

  const rejectMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await apiClient.post(`/opnames/${id}/reject`);
      return unwrap<StockOpname>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['opnames'] });
    },
  });

  return {
    opnames: opnamesQuery.data?.data || [],
    pagination: opnamesQuery.data?.meta,
    isLoading: opnamesQuery.isLoading,
    isLoadingOpnames: opnamesQuery.isLoading,
    error: opnamesQuery.error,
    refetch: opnamesQuery.refetch,
    createOpname: createMutation.mutateAsync,
    isCreatingOpname: createMutation.isPending,
    approveOpname: approveMutation.mutateAsync,
    isApprovingOpname: approveMutation.isPending,
    rejectOpname: rejectMutation.mutateAsync,
    isRejectingOpname: rejectMutation.isPending,
  };
};
