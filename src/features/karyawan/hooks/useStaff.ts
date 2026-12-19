import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { unwrap } from '@/shared/lib/apiResponse';
import type { EmploymentType, StaffMember, StaffRole } from '@/shared/types/api';

export interface StaffQueryParams {
  page?: number;
  limit?: number;
}

export interface CreateStaffPayload {
  fullName: string;
  role: StaffRole;
  employmentType?: EmploymentType;
  phone?: string;
  email?: string;
  hourlyRateIdr?: number;
  monthlySalaryIdr?: number;
  outletId?: string;
}

export type UpdateStaffPayload = Partial<CreateStaffPayload>;

export const useStaff = (params: StaffQueryParams = {}) => {
  const queryClient = useQueryClient();

  const staffQuery = useQuery({
    queryKey: ['staff', params],
    queryFn: async () => {
      const res = await apiClient.get('/staff', { params });
      return { data: unwrap<StaffMember[]>(res), meta: res.data.meta };
    },
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 3,
  });

  const createMutation = useMutation({
    mutationFn: async (payload: CreateStaffPayload) => {
      const res = await apiClient.post('/staff', payload);
      return unwrap<StaffMember>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['staff'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateStaffPayload }) => {
      const res = await apiClient.patch(`/staff/${id}`, data);
      return unwrap<StaffMember>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['staff'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/staff/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['staff'] });
    },
  });

  return {
    staffList: staffQuery.data?.data || [],
    staff: staffQuery.data?.data || [],
    pagination: staffQuery.data?.meta,
    isLoadingStaff: staffQuery.isLoading,
    staffError: staffQuery.error,
    refetchStaff: staffQuery.refetch,
    createStaff: createMutation.mutateAsync,
    isCreatingStaff: createMutation.isPending,
    updateStaff: updateMutation.mutateAsync,
    isUpdatingStaff: updateMutation.isPending,
    deleteStaff: deleteMutation.mutateAsync,
    isDeletingStaff: deleteMutation.isPending,
  };
};

export const useStaffMember = (id: string | null | undefined) =>
  useQuery({
    queryKey: ['staff', id],
    queryFn: async () => unwrap<StaffMember>(await apiClient.get(`/staff/${id}`)),
    enabled: Boolean(id) && authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 3,
  });

// Endpoint Phase 2: backend membalas 501 NOT_IMPLEMENTED.
// Tetap disediakan agar tab Roster/Performance/Payroll dapat menampilkan state.
export const useStaffPhase2Stub = (resource: 'roster' | 'performance' | 'payroll') =>
  useQuery({
    queryKey: ['staff', resource],
    queryFn: async () => unwrap<unknown>(await apiClient.get(`/staff/${resource}`)),
    enabled: false,
    retry: false,
  });
