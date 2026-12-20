import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { unwrap } from '@/shared/lib/apiResponse';
import type { HppPreview, Product, ProductDetail, ProductKind, RecipeLine } from '@/shared/types/api';

export interface ProductQueryParams {
  search?: string;
  page?: number;
  limit?: number;
}

export interface CreateProductPayload {
  name: string;
  category: string;
  sku: string;
  sellingPriceIdr: number;
  kind?: ProductKind;
  recipe?: RecipeLine[];
}

export type UpdateProductPayload = Partial<CreateProductPayload> & {
  isActive?: boolean;
};

export interface PreviewHppPayload {
  sellingPriceIdr: number;
  recipe: RecipeLine[];
}

export const useProducts = (params: ProductQueryParams = {}) => {
  const queryClient = useQueryClient();

  const productsQuery = useQuery({
    queryKey: ['products', params],
    queryFn: async () => {
      const res = await apiClient.get('/products', { params });
      return { data: unwrap<Product[]>(res), meta: res.data.meta };
    },
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 3,
  });

  const createMutation = useMutation({
    mutationFn: async (payload: CreateProductPayload) => {
      const res = await apiClient.post('/products', payload);
      return unwrap<Product>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateProductPayload }) => {
      const res = await apiClient.patch(`/products/${id}`, data);
      return unwrap<Product>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/products/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  const previewHppMutation = useMutation({
    mutationFn: async (payload: PreviewHppPayload) => {
      const res = await apiClient.post('/products/preview-hpp', payload);
      return unwrap<HppPreview>(res);
    },
  });

  return {
    products: productsQuery.data?.data || [],
    pagination: productsQuery.data?.meta,
    isLoading: productsQuery.isLoading,
    isError: productsQuery.isError,
    error: productsQuery.error,
    refetch: productsQuery.refetch,

    createProduct: createMutation.mutateAsync,
    isCreating: createMutation.isPending,

    updateProduct: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,

    deleteProduct: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending,

    previewHpp: previewHppMutation.mutateAsync,
    isPreviewingHpp: previewHppMutation.isPending,
    previewHppResult: previewHppMutation.data,
  };
};

export const useProduct = (id: string | null | undefined) =>
  useQuery({
    queryKey: ['products', id],
    queryFn: async () => unwrap<ProductDetail>(await apiClient.get(`/products/${id}`)),
    enabled: Boolean(id) && authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 5,
  });
