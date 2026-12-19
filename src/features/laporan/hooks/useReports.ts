import { useMutation, useQuery } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { unwrap } from '@/shared/lib/apiResponse';
import type {
  ExportJobCreated,
  ExportJobStatus,
  IngredientCategory,
  OrderType,
  PaymentMethod,
  Sale,
  StockReportItem,
} from '@/shared/types/api';

export interface SalesReportParams {
  search?: string;
  paymentMethod?: PaymentMethod;
  orderType?: OrderType;
  status?: 'paid' | 'pending' | 'cancelled';
  from?: string;
  to?: string;
  page?: number;
  limit?: number;
}

export interface StockReportParams {
  search?: string;
  category?: IngredientCategory;
  status?: 'ok' | 'low' | 'critical' | 'overstock';
  from?: string;
  to?: string;
  page?: number;
  limit?: number;
}

export interface ExportSalesPayload {
  format: 'xlsx' | 'pdf';
  search?: string;
  paymentMethod?: PaymentMethod;
  orderType?: OrderType;
  status?: 'paid' | 'pending' | 'cancelled';
  from?: string;
  to?: string;
}

export const useSalesReport = (params: SalesReportParams = {}) =>
  useQuery({
    queryKey: ['reports', 'sales', params],
    queryFn: async () => {
      const res = await apiClient.get('/reports/sales', { params });
      return { data: unwrap<Sale[]>(res), meta: res.data.meta };
    },
    enabled: authStorage.isAuthenticated() && Boolean(authStorage.getActiveOutletId()),
    staleTime: 1000 * 60 * 5,
  });

export const useStockReport = (params: StockReportParams = {}) =>
  useQuery({
    queryKey: ['reports', 'stock', params],
    queryFn: async () => {
      const res = await apiClient.get('/reports/stock', { params });
      return { data: unwrap<StockReportItem[]>(res), meta: res.data.meta };
    },
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 5,
  });

// Alias lama: laporan inventori/stok memakai endpoint /reports/stock
export const useInventoryReport = useStockReport;

export const useExportSales = () =>
  useMutation({
    mutationFn: async (payload: ExportSalesPayload) => {
      const res = await apiClient.post('/reports/sales/export', payload);
      return unwrap<ExportJobCreated>(res);
    },
  });

export const useExportJob = (jobId: string | null | undefined) =>
  useQuery({
    queryKey: ['reports', 'jobs', jobId],
    queryFn: async () => unwrap<ExportJobStatus>(await apiClient.get(`/reports/jobs/${jobId}`)),
    enabled: Boolean(jobId) && authStorage.isAuthenticated(),
    staleTime: 1000 * 60,
  });

export const useReports = () => {
  const exportSalesMutation = useExportSales();

  return {
    useSalesReport,
    useInventoryReport,
    useStockReport,
    exportSales: exportSalesMutation.mutateAsync,
    isExporting: exportSalesMutation.isPending,
    useExportJob,
  };
};
