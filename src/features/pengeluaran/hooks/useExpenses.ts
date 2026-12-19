import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { unwrap } from '@/shared/lib/apiResponse';
import type {
  Expense,
  ExpenseCategory,
  ExpensesSummary,
  PaymentMethod,
  PayStatus,
  Uom,
} from '@/shared/types/api';

export interface ExpenseQueryParams {
  search?: string;
  category?: ExpenseCategory;
  datePreset?: 'today' | 'yesterday' | 'custom';
  from?: string;
  to?: string;
  page?: number;
  limit?: number;
}

export interface CreateExpensePayload {
  date: string; // YYYY-MM-DD
  name: string;
  category: ExpenseCategory;
  qty: number;
  uom: Uom;
  unitPriceIdr: number;
  supplierId?: string;
  supplierName?: string;
  paymentMethod: PaymentMethod;
  payStatus: PayStatus;
  notes?: string;
  countedInCogs?: boolean;
  inputMethod?: 'MANUAL' | 'AI_RECEIPT';
  receiptImageUrl?: string;
  receiptConfidence?: number;
  receiptNumber?: string;
}

export type UpdateExpensePayload = Partial<CreateExpensePayload>;

export const useExpenses = (params: ExpenseQueryParams = {}) => {
  const queryClient = useQueryClient();

  const expensesQuery = useQuery({
    queryKey: ['expenses', params],
    queryFn: async () => {
      const res = await apiClient.get('/expenses', { params });
      return { data: unwrap<Expense[]>(res), meta: res.data.meta };
    },
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 3,
  });

  const summaryQuery = useQuery({
    queryKey: ['expenses', 'summary'],
    queryFn: async () => unwrap<ExpensesSummary>(await apiClient.get('/expenses/summary')),
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 3,
  });

  const createMutation = useMutation({
    mutationFn: async (payload: CreateExpensePayload) => {
      const res = await apiClient.post('/expenses', payload);
      return unwrap<Expense>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateExpensePayload }) => {
      const res = await apiClient.patch(`/expenses/${id}`, data);
      return unwrap<Expense>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/expenses/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });

  return {
    expenses: expensesQuery.data?.data || [],
    pagination: expensesQuery.data?.meta,
    isLoading: expensesQuery.isLoading,
    isError: expensesQuery.isError,
    error: expensesQuery.error,
    refetch: expensesQuery.refetch,

    summary: summaryQuery.data,
    isLoadingSummary: summaryQuery.isLoading,

    createExpense: createMutation.mutateAsync,
    isCreating: createMutation.isPending,

    updateExpense: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,

    deleteExpense: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending,
  };
};

export const useExpense = (id: string | null | undefined) =>
  useQuery({
    queryKey: ['expenses', id],
    queryFn: async () => unwrap<Expense>(await apiClient.get(`/expenses/${id}`)),
    enabled: Boolean(id) && authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 3,
  });

export type ExpensesSummaryData = ExpensesSummary;
