import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { unwrap } from '@/shared/lib/apiResponse';
import type { AiChatResponse, AiContext, AiConversation } from '@/shared/types/api';

export interface SendAiChatPayload {
  message: string;
  conversationId?: string;
  clientMessageId?: string;
}

export type AiContextRange = 'today' | 'yesterday' | 'week' | 'month';

export const useAiConversation = (conversationId: string | null | undefined) =>
  useQuery({
    queryKey: ['ai', 'conversation', conversationId],
    queryFn: async () =>
      unwrap<AiConversation>(await apiClient.get(`/ai/conversations/${conversationId}`)),
    enabled: Boolean(conversationId) && authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 2,
  });

export const useAiContext = (range: AiContextRange = 'week') =>
  useQuery({
    queryKey: ['ai', 'context', range],
    queryFn: async () => unwrap<AiContext>(await apiClient.get('/ai/context', { params: { range } })),
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 5,
  });

export const useAi = () => {
  const queryClient = useQueryClient();

  const chatMutation = useMutation({
    mutationFn: async (payload: SendAiChatPayload) => {
      const res = await apiClient.post('/ai/chat', payload);
      return unwrap<AiChatResponse>(res);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['ai', 'conversation', data.conversationId] });
    },
  });

  const resetMutation = useMutation({
    mutationFn: async (conversationId: string) => {
      const res = await apiClient.post(`/ai/conversations/${conversationId}/reset`);
      return unwrap<{ conversationId: string }>(res);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ai'] });
    },
  });

  const askAdvisorMutation = useMutation({
    mutationFn: async (payload: { prompt: string; range?: AiContextRange }) => {
      const res = await apiClient.post('/ai/advisor', payload);
      return unwrap<unknown>(res);
    },
  });

  return {
    sendMessage: chatMutation.mutateAsync,
    isThinking: chatMutation.isPending,
    chatError: chatMutation.error,
    chatResult: chatMutation.data,

    resetConversation: resetMutation.mutateAsync,
    isResettingConversation: resetMutation.isPending,

    askAdvisor: askAdvisorMutation.mutateAsync,
    isAskingAdvisor: askAdvisorMutation.isPending,

    useConversation: useAiConversation,
    useContextData: useAiContext,
  };
};
