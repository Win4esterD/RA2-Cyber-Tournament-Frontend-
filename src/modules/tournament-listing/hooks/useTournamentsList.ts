import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { tournamentsListingService } from '@/modules/tournament-listing/services/tournamentsListingService';
import type { TournamentListingSearchParamsType } from '@/modules/tournament-listing/types/tournamentsListingTypes';
import { tournamentListKeys } from '@/modules/tournament-listing/consts';
import type { ErrorResponseType } from '@/modules/shared/global_types/ErrorResponseType';
import type { TournamentListResponseType } from '@/modules/tournament-listing/types/tournamentsListingTypes';

export function useTournamentsList(
  searchParams: TournamentListingSearchParamsType,
  page: number,
) {
  const { query, status } = searchParams;

  return useQuery<TournamentListResponseType | null, ErrorResponseType>({
    queryKey: [tournamentListKeys.tournamentList, query, status, page],
    queryFn: async () => {
      const actualSearchParams = { ...searchParams, page };
      const response = tournamentsListingService.fetchTournaments(actualSearchParams);
      return response;
    },
    placeholderData: keepPreviousData,
    staleTime: 0,
    refetchOnMount: 'always',
  });
}
