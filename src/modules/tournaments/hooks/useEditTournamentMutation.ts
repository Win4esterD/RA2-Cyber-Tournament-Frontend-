import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tournamentService } from '@/modules/tournaments/services/tournamentsService';
import type { UpdateTournamentType } from '@/modules/tournaments/types/TournamentTypes';
import type { ErrorResponseType } from '@/modules/shared/global_types/ErrorResponseType';
import { useErrorStore } from '@/modules/shared/stores/ErrorStore';
import { tournamentQueryKeys } from '@/modules/tournaments/consts';

export function useEditTournamentMutation(onSuccess?: () => void) {
  const setError = useErrorStore((state) => state.setError);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (data: { tournamentId: number; values: UpdateTournamentType }) => {
      const response = await tournamentService.updateTournament(
        data.tournamentId,
        data.values,
      );
      return response;
    },
    onError(error: ErrorResponseType) {
      setError(error);
    },
    onSuccess(data) {
      queryClient.setQueryData([tournamentQueryKeys.tournament, data.id], data);
      if (onSuccess) {
        onSuccess();
      }
    },
  });

  return mutation;
}
