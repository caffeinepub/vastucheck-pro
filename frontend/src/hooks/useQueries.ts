import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { VastuInput, EvaluationResult } from '../backend';

export function useEvaluateVastu() {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  return useMutation<EvaluationResult, Error, VastuInput>({
    mutationFn: async (input: VastuInput) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.evaluateVastu(input);
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['vastuResult'], data);
    },
  });
}

export function useSubmitLead() {
  const { actor } = useActor();

  return useMutation<void, Error, { name: string; phone: string; email: string }>({
    mutationFn: async ({ name, phone, email }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.submitLead(name, phone, email);
    },
  });
}

export function useHasLead() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['hasLead'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.hasLead();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetVastuResult() {
  return useQuery<EvaluationResult | null>({
    queryKey: ['vastuResult'],
    queryFn: () => null,
    staleTime: Infinity,
  });
}
