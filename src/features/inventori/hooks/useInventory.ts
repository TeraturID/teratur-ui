import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { unwrap } from '@/shared/lib/apiResponse';
import type { InventoryItem, ItemType, StockMovement } from '@/shared/types/api';

export interface InventoryQueryParams {
  search?: string;
  itemType?: ItemType;
  warehouseId?: string;
  page?: number;
  limit?: number;
}

export interface StockAdjustmentPayload {
  itemType: ItemType;
  itemId: string;
  warehouseId?: string;
  direction: 'in' | 'out';
  qty: number;
  unitCost?: number;
  notes?: string;
}

export interface MovementQueryParams {
  page?: number;
  limit?: number;
}

export const useInventory = (params: InventoryQueryParams = {}) => {
  const queryClient = useQueryClient();

  const inventoryQuery = useQuery({
    queryKey: ['inventory', params],
    queryFn: async () => {
      const res = await apiClient.get('/inventory', { params });
      return { data: unwrap<InventoryItem[]>(res), meta: res.data.meta };
    },
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 2,
  });

  const adjustmentMutation = useMutation({
    mutationFn: async (payload: StockAdjustmentPayload) => {
      const res = await apiClient.post('/inventory/adjustments', payload);
      return unwrap<{
        balance: { qtyOnHand: number; avgUnitCost: number };
        movement: StockMovement;
      }>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      queryClient.invalidateQueries({ queryKey: ['reports'] });
    },
  });

  return {
    inventory: inventoryQuery.data?.data || [],
    balances: inventoryQuery.data?.data || [],
    pagination: inventoryQuery.data?.meta,
    isLoading: inventoryQuery.isLoading,
    isLoadingBalances: inventoryQuery.isLoading,
    isError: inventoryQuery.isError,
    error: inventoryQuery.error,
    refetch: inventoryQuery.refetch,
    refetchBalances: inventoryQuery.refetch,

    createAdjustment: adjustmentMutation.mutateAsync,
    isCreatingAdjustment: adjustmentMutation.isPending,
  };
};

export const useInventoryMovements = (
  itemType: ItemType | null | undefined,
  itemId: string | null | undefined,
  params: MovementQueryParams = {}
) =>
  useQuery({
    queryKey: ['inventory', 'movements', itemType, itemId, params],
    queryFn: async () => {
      const res = await apiClient.get(`/inventory/${itemType}/${itemId}/movements`, { params });
      return { data: unwrap<StockMovement[]>(res), meta: res.data.meta };
    },
    enabled: Boolean(itemType && itemId) && authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 2,
  });
