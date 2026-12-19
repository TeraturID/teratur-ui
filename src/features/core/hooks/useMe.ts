import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { unwrap } from '@/shared/lib/apiResponse';
import type { MeProfile, NotificationPreferences, UserSession } from '@/shared/types/api';

export interface UpdateProfilePayload {
  fullName?: string;
  jobTitle?: string;
  phone?: string;
  avatarUrl?: string | null;
}

export interface DisableAccountPayload {
  confirmEmail?: string;
}

export const useMe = () => {
  const queryClient = useQueryClient();

  const profileQuery = useQuery({
    queryKey: ['me'],
    queryFn: async () => unwrap<MeProfile>(await apiClient.get('/me')),
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 10,
  });

  const updateProfileMutation = useMutation({
    mutationFn: async (payload: UpdateProfilePayload) => {
      const res = await apiClient.patch('/me', payload);
      return unwrap<MeProfile>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['me'] });
    },
  });

  const updateNotificationPreferencesMutation = useMutation({
    mutationFn: async (payload: NotificationPreferences) => {
      const res = await apiClient.patch('/me/notification-preferences', payload);
      return unwrap<NotificationPreferences>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['me'] });
    },
  });

  const disableAccountMutation = useMutation({
    mutationFn: async (payload: DisableAccountPayload = {}) => {
      const res = await apiClient.post('/me/disable', payload);
      return unwrap<{ id: string; status: string }>(res);
    },
    onSuccess: () => {
      authStorage.clearAuthSession();
      queryClient.clear();
    },
  });

  return {
    profile: profileQuery.data,
    isLoadingProfile: profileQuery.isLoading,
    profileError: profileQuery.error,
    refetchProfile: profileQuery.refetch,

    updateProfile: updateProfileMutation.mutateAsync,
    isUpdatingProfile: updateProfileMutation.isPending,

    updateNotificationPreferences: updateNotificationPreferencesMutation.mutateAsync,
    isUpdatingNotificationPreferences: updateNotificationPreferencesMutation.isPending,

    disableAccount: disableAccountMutation.mutateAsync,
    isDisablingAccount: disableAccountMutation.isPending,
  };
};

export const useMySessions = () => {
  const queryClient = useQueryClient();

  const sessionsQuery = useQuery({
    queryKey: ['me', 'sessions'],
    queryFn: async () => unwrap<UserSession[]>(await apiClient.get('/me/sessions')),
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 2,
  });

  const revokeSessionMutation = useMutation({
    mutationFn: async (sessionId: string) => {
      const res = await apiClient.delete(`/me/sessions/${sessionId}`);
      return unwrap<{ id: string }>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['me', 'sessions'] });
    },
  });

  return {
    sessions: sessionsQuery.data || [],
    isLoadingSessions: sessionsQuery.isLoading,
    sessionsError: sessionsQuery.error,
    refetchSessions: sessionsQuery.refetch,
    revokeSession: revokeSessionMutation.mutateAsync,
    isRevokingSession: revokeSessionMutation.isPending,
  };
};
