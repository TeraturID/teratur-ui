import { useMutation, useQueries, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { unwrap } from '@/shared/lib/apiResponse';
import type { Outlet, Warehouse } from '@/shared/types/api';

export interface CreateOutletPayload {
  name: string;
  businessType?:
    | 'coffee_bakery'
    | 'restaurant'
    | 'warung'
    | 'retail'
    | 'catering'
    | 'food_manufacture';
  address?: string;
  city?: string;
  phone?: string;
}

export type UpdateOutletPayload = Partial<CreateOutletPayload>;

export interface CreateWarehousePayload {
  name: string;
  code: string;
  isDefault?: boolean;
}

export type UpdateWarehousePayload = Partial<CreateWarehousePayload>;

export const useOutlets = () => {
  const queryClient = useQueryClient();
  const activeOutletId = authStorage.getActiveOutletId();

  const outletsQuery = useQuery({
    queryKey: ['outlets'],
    queryFn: async () => unwrap<Outlet[]>(await apiClient.get('/outlets')),
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 10,
  });

  const createOutletMutation = useMutation({
    mutationFn: async (payload: CreateOutletPayload) => {
      const res = await apiClient.post('/outlets', payload);
      return unwrap<Outlet>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['outlets'] });
    },
  });

  const updateOutletMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateOutletPayload }) => {
      const res = await apiClient.patch(`/outlets/${id}`, data);
      return unwrap<Outlet>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['outlets'] });
    },
  });

  const switchActiveOutlet = (outletId: string) => {
    authStorage.setActiveOutletId(outletId);
    window.location.reload();
  };

  return {
    outlets: outletsQuery.data || [],
    isLoadingOutlets: outletsQuery.isLoading,
    outletsError: outletsQuery.error,
    refetchOutlets: outletsQuery.refetch,
    activeOutletId,
    switchActiveOutlet,
    createOutlet: createOutletMutation.mutateAsync,
    isCreatingOutlet: createOutletMutation.isPending,
    updateOutlet: updateOutletMutation.mutateAsync,
    isUpdatingOutlet: updateOutletMutation.isPending,
  };
};

export const useOutlet = (outletId: string | null | undefined) =>
  useQuery({
    queryKey: ['outlets', outletId],
    queryFn: async () => unwrap<Outlet>(await apiClient.get(`/outlets/${outletId}`)),
    enabled: Boolean(outletId) && authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 5,
  });

export const useAllWarehouses = () => {
  const { outlets, isLoadingOutlets } = useOutlets();

  const queries = useQueries({
    queries: outlets.map((outlet) => ({
      queryKey: ['warehouses', outlet.id],
      queryFn: async () =>
        unwrap<Warehouse[]>(await apiClient.get(`/outlets/${outlet.id}/warehouses`)),
      enabled: authStorage.isAuthenticated(),
      staleTime: 1000 * 60 * 10,
    })),
  });

  const warehouses = queries.flatMap((query, index) =>
    (query.data || []).map((warehouse) => ({
      ...warehouse,
      outletName: outlets[index]?.name,
    }))
  );

  return {
    warehouses,
    isLoading: isLoadingOutlets || queries.some((query) => query.isLoading),
  };
};

export const useWarehouses = (outletId?: string | null) => {
  const targetOutletId = outletId || authStorage.getActiveOutletId();

  return useQuery({
    queryKey: ['warehouses', targetOutletId],
    queryFn: async () =>
      unwrap<Warehouse[]>(await apiClient.get(`/outlets/${targetOutletId}/warehouses`)),
    enabled: Boolean(targetOutletId) && authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 10,
  });
};

export const useCreateWarehouse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      outletId,
      data,
    }: {
      outletId: string;
      data: CreateWarehousePayload;
    }) => {
      const res = await apiClient.post(`/outlets/${outletId}/warehouses`, data);
      return unwrap<Warehouse>(res);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['warehouses', variables.outletId] });
    },
  });
};

export const useUpdateWarehouse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateWarehousePayload }) => {
      const res = await apiClient.patch(`/warehouses/${id}`, data);
      return unwrap<Warehouse>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['warehouses'] });
    },
  });
};
