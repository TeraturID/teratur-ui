import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/shared/lib/apiClient";
import { authStorage } from "@/shared/lib/authStorage";
import { unwrap } from "@/shared/lib/apiResponse";
import type { Warehouse } from "@/shared/types/api";

export interface CreateWarehousePayload {
  name: string;
  code: string;
  isDefault?: boolean;
}

export type UpdateWarehousePayload = Partial<CreateWarehousePayload>;

export const useWarehouses = () => {
  const queryClient = useQueryClient();
  const outletId = authStorage.getActiveOutletId();

  const warehousesQuery = useQuery({
    queryKey: ["warehouses", outletId],
    queryFn: async () =>
      unwrap<Warehouse[]>(
        await apiClient.get(`/outlets/${outletId}/warehouses`),
      ),
    enabled: authStorage.isAuthenticated() && Boolean(outletId),
    staleTime: 1000 * 60 * 5,
  });

  const createMutation = useMutation({
    mutationFn: async (payload: CreateWarehousePayload) => {
      const res = await apiClient.post(
        `/outlets/${outletId}/warehouses`,
        payload,
      );
      return unwrap<Warehouse>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["warehouses"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: UpdateWarehousePayload;
    }) => {
      const res = await apiClient.patch(`/warehouses/${id}`, data);
      return unwrap<Warehouse>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["warehouses"] });
    },
  });

  return {
    warehouses: warehousesQuery.data || [],
    isLoadingWarehouses: warehousesQuery.isLoading,
    warehousesError: warehousesQuery.error,
    refetchWarehouses: warehousesQuery.refetch,
    hasActiveOutlet: Boolean(outletId),
    createWarehouse: createMutation.mutateAsync,
    isCreatingWarehouse: createMutation.isPending,
    updateWarehouse: updateMutation.mutateAsync,
    isUpdatingWarehouse: updateMutation.isPending,
  };
};
