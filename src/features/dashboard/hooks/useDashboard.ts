import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { unwrap } from '@/shared/lib/apiResponse';
import type { DashboardData, ItemType, Uom, WasteRecord } from '@/shared/types/api';

export interface DashboardQueryParams {
  range?: 'today' | 'yesterday' | 'week' | 'month' | 'custom';
  from?: string;
  to?: string;
  outletId?: string;
}

export interface DashboardRecordWastePayload {
  warehouseId?: string;
  itemType: ItemType;
  itemId: string;
  qty: number;
  uom: Uom;
  reason: 'expired' | 'damaged' | 'trial_fail' | 'lost';
  lossIdr?: number;
}

export const useDashboard = (params: DashboardQueryParams = {}) => {
  const queryClient = useQueryClient();
  const range = params.range || 'month';
  const activeOutletId = params.outletId || authStorage.getActiveOutletId();

  const dashboardQuery = useQuery({
    queryKey: ['dashboard', { range, from: params.from, to: params.to, outletId: activeOutletId }],
    queryFn: async () => {
      const queryParams: Record<string, string> = { range };
      if (params.from && params.to) {
        queryParams.from = params.from;
        queryParams.to = params.to;
      }
      if (activeOutletId) {
        queryParams.outletId = activeOutletId;
      }

      const res = await apiClient.get('/dashboard', { params: queryParams });
      return unwrap<DashboardData>(res);
    },
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 2,
    refetchOnWindowFocus: true,
  });

  const recordWasteMutation = useMutation({
    mutationFn: async (payload: DashboardRecordWastePayload) => {
      const res = await apiClient.post('/wastes', payload);
      return unwrap<WasteRecord>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      queryClient.invalidateQueries({ queryKey: ['wastes'] });
    },
  });

  return {
    dashboardData: dashboardQuery.data,
    isLoading: dashboardQuery.isLoading,
    isError: dashboardQuery.isError,
    error: dashboardQuery.error,
    refetch: dashboardQuery.refetch,

    recordWaste: recordWasteMutation.mutateAsync,
    isRecordingWaste: recordWasteMutation.isPending,
  };
};
