import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { unwrap } from '@/shared/lib/apiResponse';
import type { PayrollStub } from '@/shared/types/api';

export interface PayrollQueryParams {
  page?: number;
  limit?: number;
}

export interface CreatePayrollStubPayload {
  staffId: string;
  periodStart: string;
  periodEnd: string;
  baseSalaryIdr: number;
  bonusIdr?: number;
  deductionsIdr?: number;
  notes?: string;
}

export const usePayroll = (params: PayrollQueryParams = {}) => {
  const queryClient = useQueryClient();

  const payrollQuery = useQuery({
    queryKey: ['payroll', params],
    queryFn: async () => {
      const res = await apiClient.get('/payroll', { params });
      return { data: unwrap<PayrollStub[]>(res), meta: res.data.meta };
    },
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 5,
  });

  const createMutation = useMutation({
    mutationFn: async (payload: CreatePayrollStubPayload) => {
      const res = await apiClient.post('/payroll', payload);
      return unwrap<PayrollStub>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payroll'] });
    },
  });

  return {
    payrolls: payrollQuery.data?.data || [],
    pagination: payrollQuery.data?.meta,
    isLoading: payrollQuery.isLoading,
    isLoadingPayroll: payrollQuery.isLoading,
    error: payrollQuery.error,
    refetch: payrollQuery.refetch,
    createPayrollStub: createMutation.mutateAsync,
    isCreatingPayrollStub: createMutation.isPending,
  };
};
