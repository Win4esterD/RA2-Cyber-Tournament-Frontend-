import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tournamentService } from '@/modules/tournaments/services/tournamentsService';
import type { ErrorResponseType } from '@/modules/shared/global_types/ErrorResponseType';
import { useErrorStore } from '@/modules/shared/stores/ErrorStore';
import { tournamentQueryKeys } from '@/modules/tournaments/consts';

interface CreateSingleEliminationBracketsData {
  tournamentId: number;
  winsRequired?: number;
}

export function useCreateSingleEliminationBracketsMutation() {
  const setError = useErrorStore((state) => state.setError);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateSingleEliminationBracketsData) => {
      const response = await tournamentService.createSingleEliminationBrackets(
        data.tournamentId,
        data.winsRequired,
      );
      return response;
    },
    onError(error: ErrorResponseType) {
      setError(error);
    },
    onSuccess() {
      // Update the matches query with the newly created brackets
      queryClient.invalidateQueries({ queryKey: [tournamentQueryKeys.matches] });
      queryClient.invalidateQueries({ queryKey: [tournamentQueryKeys.tournament] });
    },
  });
}
