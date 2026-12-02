import type { CreateTournamentSchemaType } from '@/modules/tournaments/schemas/useCreateTournamentSchema';
import { useErrorStore } from '@/modules/shared/stores/ErrorStore';
import { useMutation } from '@tanstack/react-query';
import { tournamentService } from '@/modules/tournaments/services/tournamentsService';
import type { ErrorResponseType } from '@/modules/shared/global_types/ErrorResponseType';
import { useRouter } from '@/i18n/navigation';

export function useCreateTournamentMutation() {
  const setError = useErrorStore((state) => state.setError);
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: async (data: CreateTournamentSchemaType) => {
      const serverData = {
        ...data,
        startDate: new Date(data.startDate),
        streamUrl: data.streamUrl !== '' ? data.streamUrl : null,
      };
      const response = await tournamentService.createTournament(serverData);
      return response;
    },
    onError(error: ErrorResponseType) {
      setError(error);
    },
    onSuccess(data) {
      router.push(`/tournament/${data.id}`);
    },
  });

  return mutation;
}
