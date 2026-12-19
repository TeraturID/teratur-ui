import { useQuery } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { unwrap } from '@/shared/lib/apiResponse';
import type { SubscriptionDetails } from '@/shared/types/api';

export const useBilling = () => {
  const subscriptionQuery = useQuery({
    queryKey: ['billing', 'subscription'],
    queryFn: async () =>
      unwrap<SubscriptionDetails>(await apiClient.get('/billing/subscription')),
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 10,
  });

  return {
    subscription: subscriptionQuery.data,
    isLoadingSubscription: subscriptionQuery.isLoading,
    subscriptionError: subscriptionQuery.error,
    refetchSubscription: subscriptionQuery.refetch,
  };
};
