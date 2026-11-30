import type { TournamentType } from '@/modules/tournaments/types/TournamentTypes';
import type { ErrorResponseType } from '@/modules/shared/global_types/ErrorResponseType';
import { useQuery } from '@tanstack/react-query';
import { tournamentService } from '@/modules/tournaments/services/tournamentsService';

export function useTournamentQuery(tournamentId: number) {
  return useQuery<TournamentType, ErrorResponseType>({
    queryKey: ['tournament', tournamentId],
    queryFn: () => tournamentService.getTournament(tournamentId),
    staleTime: 0,
    refetchOnMount: 'always',
  });
}
