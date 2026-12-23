import { useQuery } from '@tanstack/react-query';
import { tournamentQueryKeys } from '@/modules/tournaments/consts';
import { tournamentService } from '@/modules/tournaments/services/tournamentsService';
import type { TournamentMatch } from '@/modules/tournaments/types/TournamentTypes';
import type { ErrorResponseType } from '@/modules/shared/global_types/ErrorResponseType';

const { tournament, matches } = tournamentQueryKeys;

export function useTournamentMatches(tournamentId: number, bracketsWereCreated: boolean) {
  const query = useQuery<TournamentMatch[] | null, ErrorResponseType>({
    queryKey: [matches, tournament, tournamentId],
    queryFn: async () => {
      const response = await tournamentService.getTournamentMatches(tournamentId);
      return response;
    },
    staleTime: 0,
    refetchOnMount: 'always',
    enabled: bracketsWereCreated && Boolean(tournamentId),
  });

  return query;
}
