import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { unwrap } from '@/shared/lib/apiResponse';
import type { Supplier } from '@/shared/types/api';

export interface CreateSupplierPayload {
  name: string;
  phone?: string;
  email?: string;
  notes?: string;
}

export type UpdateSupplierPayload = Partial<CreateSupplierPayload>;

export const useSuppliers = () => {
  const queryClient = useQueryClient();

  const suppliersQuery = useQuery({
    queryKey: ['suppliers'],
    queryFn: async () => unwrap<Supplier[]>(await apiClient.get('/suppliers')),
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 10,
  });

  const createMutation = useMutation({
    mutationFn: async (payload: CreateSupplierPayload) => {
      const res = await apiClient.post('/suppliers', payload);
      return unwrap<Supplier>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['suppliers'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateSupplierPayload }) => {
      const res = await apiClient.patch(`/suppliers/${id}`, data);
      return unwrap<Supplier>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['suppliers'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/suppliers/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['suppliers'] });
    },
  });

  return {
    suppliers: suppliersQuery.data || [],
    isLoadingSuppliers: suppliersQuery.isLoading,
    suppliersError: suppliersQuery.error,
    refetchSuppliers: suppliersQuery.refetch,
    createSupplier: createMutation.mutateAsync,
    isCreatingSupplier: createMutation.isPending,
    updateSupplier: updateMutation.mutateAsync,
    isUpdatingSupplier: updateMutation.isPending,
    deleteSupplier: deleteMutation.mutateAsync,
    isDeletingSupplier: deleteMutation.isPending,
  };
};

export const useSupplier = (id: string | null | undefined) =>
  useQuery({
    queryKey: ['suppliers', id],
    queryFn: async () => unwrap<Supplier>(await apiClient.get(`/suppliers/${id}`)),
    enabled: Boolean(id) && authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 5,
  });
