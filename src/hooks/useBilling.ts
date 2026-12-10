import { useQuery } from '@tanstack/react-query';
import apiClient from '../api/client';
import { authStorage } from '../utils/authStorage';
import { unwrap } from './shared';
import type { SubscriptionDetails } from '../types/api';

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
