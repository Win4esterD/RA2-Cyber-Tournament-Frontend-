import type { TournamentType } from '@/modules/tournaments/types/TournamentTypes';
import type { ErrorResponseType } from '@/modules/shared/global_types/ErrorResponseType';
import { useQuery } from '@tanstack/react-query';
import { tournamentService } from '@/modules/tournaments/services/tournamentsService';
import { tournamentQueryKeys } from '@/modules/tournaments/consts';

export function useTournamentQuery(tournamentId: number) {
  return useQuery<TournamentType, ErrorResponseType>({
    queryKey: [tournamentQueryKeys.tournament, tournamentId],
    queryFn: () => tournamentService.getTournament(tournamentId),
    staleTime: 0,
    refetchOnMount: 'always',
  });
}
