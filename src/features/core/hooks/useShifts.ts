import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { unwrap } from '@/shared/lib/apiResponse';
import type { Shift } from '@/shared/types/api';

export interface ShiftQueryParams {
  page?: number;
  limit?: number;
}

export interface OpenShiftPayload {
  startingCashIdr: number;
  shiftName?: 'morning' | 'evening';
  cashierStaffId?: string;
  notes?: string;
}

export interface CloseShiftPayload {
  actualPhysicalCashIdr?: number;
  endingCashIdr?: number;
  notes?: string;
}

export const useShifts = (params: ShiftQueryParams = {}) => {
  const queryClient = useQueryClient();

  const activeShiftQuery = useQuery({
    queryKey: ['shifts', 'active'],
    queryFn: async () => unwrap<Shift | null>(await apiClient.get('/shifts/active')),
    enabled: authStorage.isAuthenticated() && Boolean(authStorage.getActiveOutletId()),
    staleTime: 1000 * 60,
  });

  const shiftsQuery = useQuery({
    queryKey: ['shifts', 'list', params],
    queryFn: async () => {
      const res = await apiClient.get('/shifts', { params });
      return { data: unwrap<Shift[]>(res), meta: res.data.meta };
    },
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 2,
  });

  const openMutation = useMutation({
    mutationFn: async (payload: OpenShiftPayload) => {
      const res = await apiClient.post('/shifts/open', payload);
      return unwrap<Shift>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shifts'] });
    },
  });

  const closeMutation = useMutation({
    mutationFn: async (payload: CloseShiftPayload) => {
      const res = await apiClient.post('/shifts/close', payload);
      return unwrap<Shift>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shifts'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });

  const closeByIdMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: CloseShiftPayload }) => {
      const res = await apiClient.post(`/shifts/${id}/close`, data);
      return unwrap<Shift>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shifts'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });

  return {
    activeShift: activeShiftQuery.data ?? null,
    isLoadingActiveShift: activeShiftQuery.isLoading,
    refetchActiveShift: activeShiftQuery.refetch,

    shifts: shiftsQuery.data?.data || [],
    pagination: shiftsQuery.data?.meta,
    isLoadingShifts: shiftsQuery.isLoading,
    shiftsError: shiftsQuery.error,
    refetchShifts: shiftsQuery.refetch,

    openShift: openMutation.mutateAsync,
    isOpeningShift: openMutation.isPending,
    closeShift: closeMutation.mutateAsync,
    isClosingShift: closeMutation.isPending,
    closeShiftById: closeByIdMutation.mutateAsync,
    isClosingShiftById: closeByIdMutation.isPending,
  };
};

export const useActiveShift = () =>
  useQuery({
    queryKey: ['shifts', 'active'],
    queryFn: async () => unwrap<Shift | null>(await apiClient.get('/shifts/active')),
    enabled: authStorage.isAuthenticated() && Boolean(authStorage.getActiveOutletId()),
    staleTime: 1000 * 60,
  });
