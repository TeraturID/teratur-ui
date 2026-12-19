import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { unwrap } from '@/shared/lib/apiResponse';
import type { Organization } from '@/shared/types/api';

export interface UpdateOrganizationPayload {
  name?: string;
  province?: string;
  city?: string;
}

export const useOrganizations = () => {
  const queryClient = useQueryClient();

  const currentQuery = useQuery({
    queryKey: ['organizations', 'current'],
    queryFn: async () => unwrap<Organization>(await apiClient.get('/organizations/current')),
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 10,
  });

  const updateMutation = useMutation({
    mutationFn: async (payload: UpdateOrganizationPayload) => {
      const res = await apiClient.patch('/organizations/current', payload);
      return unwrap<Organization>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['organizations', 'current'] });
      queryClient.invalidateQueries({ queryKey: ['me'] });
    },
  });

  return {
    organization: currentQuery.data,
    isLoading: currentQuery.isLoading,
    error: currentQuery.error,
    refetch: currentQuery.refetch,
    updateOrganization: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,
  };
};
