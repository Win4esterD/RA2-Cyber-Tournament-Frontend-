import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tournamentService } from '@/modules/tournaments/services/tournamentsService';
import type { UpdatePlayerPointsRequestType } from '@/modules/tournaments/types/TournamentTypes';
import type { ErrorResponseType } from '@/modules/shared/global_types/ErrorResponseType';
import { useErrorStore } from '@/modules/shared/stores/ErrorStore';
import { tournamentQueryKeys } from '@/modules/tournaments/consts';

type UpdatePlayerPointsData = {
  tournamentId: number;
  matchId: number;
  values: UpdatePlayerPointsRequestType;
};

export function useUpdatePlayerPointsMutation() {
  const setError = useErrorStore((state) => state.setError);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdatePlayerPointsData) => {
      const response = await tournamentService.updatePlayerPoints(
        data.tournamentId,
        data.matchId,
        data.values,
      );
      return response;
    },
    onError(error: ErrorResponseType) {
      setError(error);
    },
    onSuccess(data) {
      queryClient.setQueryData([tournamentQueryKeys.matches, data.id], data);
    },
  });
}
