import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '../api/client';
import { authStorage } from '../utils/authStorage';
import { unwrap } from './shared';
import type { ItemType, Uom, WasteRecord } from '../types/api';

export interface WasteQueryParams {
  page?: number;
  limit?: number;
}

export interface RecordWastePayload {
  warehouseId?: string;
  itemType: ItemType;
  itemId: string;
  qty: number;
  uom: Uom;
  reason: 'expired' | 'damaged' | 'trial_fail' | 'lost';
  lossIdr?: number;
}

export const useWastes = (params: WasteQueryParams = {}) => {
  const queryClient = useQueryClient();

  const wastesQuery = useQuery({
    queryKey: ['wastes', params],
    queryFn: async () => {
      const res = await apiClient.get('/wastes', { params });
      return { data: unwrap<WasteRecord[]>(res), meta: res.data.meta };
    },
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 2,
  });

  const createMutation = useMutation({
    mutationFn: async (payload: RecordWastePayload) => {
      const res = await apiClient.post('/wastes', payload);
      return unwrap<WasteRecord>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wastes'] });
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });

  return {
    wastes: wastesQuery.data?.data || [],
    pagination: wastesQuery.data?.meta,
    isLoading: wastesQuery.isLoading,
    isLoadingWastes: wastesQuery.isLoading,
    error: wastesQuery.error,
    refetch: wastesQuery.refetch,
    recordWaste: createMutation.mutateAsync,
    isRecordingWaste: createMutation.isPending,
  };
};
