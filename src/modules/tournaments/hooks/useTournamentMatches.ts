import { useQuery } from '@tanstack/react-query';
import { tournamentQueryKeys } from '@/modules/tournaments/consts';
import { tournamentService } from '@/modules/tournaments/services/tournamentsService';

const { tournament, matches } = tournamentQueryKeys;

export function useTournamentMatches(tournamentId: number, bracketsWereCreated: boolean) {
  const query = useQuery({
    queryKey: [tournament, tournamentId, matches],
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
