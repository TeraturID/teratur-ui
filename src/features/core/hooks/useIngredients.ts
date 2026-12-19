import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { unwrap } from '@/shared/lib/apiResponse';
import type {
  Ingredient,
  IngredientCategory,
  Supplier,
  Uom,
} from '@/shared/types/api';

export interface IngredientQueryParams {
  search?: string;
  category?: IngredientCategory;
  page?: number;
  limit?: number;
}

export interface CreateIngredientPayload {
  sku: string;
  name: string;
  category: IngredientCategory;
  uom: Uom;
  purchasePriceIdr?: number;
  purchaseUnitCost?: number;
  minStock?: number;
  leadTimeDays?: number;
  supplierId?: string;
  supplierName?: string;
}

export type UpdateIngredientPayload = Partial<CreateIngredientPayload>;

export const useIngredients = (params: IngredientQueryParams = {}) => {
  const queryClient = useQueryClient();

  const ingredientsQuery = useQuery({
    queryKey: ['ingredients', params],
    queryFn: async () => {
      const res = await apiClient.get('/ingredients', { params });
      return { data: unwrap<Ingredient[]>(res), meta: res.data.meta };
    },
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 3,
  });

  const suppliersQuery = useQuery({
    queryKey: ['suppliers'],
    queryFn: async () => unwrap<Supplier[]>(await apiClient.get('/suppliers')),
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 10,
  });

  const createMutation = useMutation({
    mutationFn: async (payload: CreateIngredientPayload) => {
      const res = await apiClient.post('/ingredients', payload);
      return unwrap<Ingredient>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ingredients'] });
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateIngredientPayload }) => {
      const res = await apiClient.patch(`/ingredients/${id}`, data);
      return unwrap<Ingredient>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ingredients'] });
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/ingredients/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ingredients'] });
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
    },
  });

  return {
    ingredients: ingredientsQuery.data?.data || [],
    pagination: ingredientsQuery.data?.meta,
    isLoading: ingredientsQuery.isLoading,
    isError: ingredientsQuery.isError,
    error: ingredientsQuery.error,
    refetch: ingredientsQuery.refetch,

    suppliers: suppliersQuery.data || [],
    isLoadingSuppliers: suppliersQuery.isLoading,

    createIngredient: createMutation.mutateAsync,
    isCreating: createMutation.isPending,

    updateIngredient: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,

    deleteIngredient: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending,
  };
};

export const useIngredient = (id: string | null | undefined) =>
  useQuery({
    queryKey: ['ingredients', id],
    queryFn: async () => unwrap<Ingredient>(await apiClient.get(`/ingredients/${id}`)),
    enabled: Boolean(id) && authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 5,
  });
