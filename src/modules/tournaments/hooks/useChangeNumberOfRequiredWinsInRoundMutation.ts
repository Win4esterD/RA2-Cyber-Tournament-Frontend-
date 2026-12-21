import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tournamentService } from '@/modules/tournaments/services/tournamentsService';
import type { ErrorResponseType } from '@/modules/shared/global_types/ErrorResponseType';
import { useErrorStore } from '@/modules/shared/stores/ErrorStore';
import { tournamentQueryKeys } from '@/modules/tournaments/consts';

type ChangeNumberOfRequiredWinsData = {
  tournamentId: number;
  roundNumber: number;
  requiredWins: number;
};

export function useChangeNumberOfRequiredWinsInRoundMutation(tournamentId: number) {
  const setError = useErrorStore((state) => state.setError);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ChangeNumberOfRequiredWinsData) => {
      const { tournamentId, requiredWins, roundNumber } = data;
      const response = await tournamentService.changeNumberOfRequiredWinsInRound(
        tournamentId,
        { requiredWins, roundNumber },
      );
      return response;
    },
    onError(error: ErrorResponseType) {
      setError(error);
    },
    async onSuccess() {
      queryClient.invalidateQueries({
        queryKey: [
          tournamentQueryKeys.matches,
          tournamentQueryKeys.tournament,
          tournamentId,
        ],
      });
    },
  });
}
