import { useQuery } from '@tanstack/react-query';
import { tournamentsListingService } from '@/modules/tournament-listing/services/tournamentsListingService';
import type { TournamentListingSearchParamsType } from '@/modules/tournament-listing/types/tournamentsListingTypes';
import { tournamentListKeys } from '@/modules/tournament-listing/consts';

export function useTournamentsList(searchParams: TournamentListingSearchParamsType) {
  const { query, status } = searchParams;

  return useQuery({
    queryKey: [tournamentListKeys.tournamentList, query, status],
    queryFn: async () => {
      const response = tournamentsListingService.fetchTournaments(searchParams);
      return response;
    },
    staleTime: 0,
    refetchOnMount: 'always',
  });
}
