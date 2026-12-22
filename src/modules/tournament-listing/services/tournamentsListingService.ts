import { apiClient } from '@/global variables/apiClient';
import type { TournamentListingSearchParamsType } from '@/modules/tournament-listing/types/tournamentsListingTypes';

export const tournamentsListingService = {
  async fetchTournaments(searchParams: TournamentListingSearchParamsType) {
    const response = await apiClient.get('/tournaments', {
      params: searchParams,
    });
    return response.data;
  },
};
