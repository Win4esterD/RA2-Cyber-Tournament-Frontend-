import { apiClient } from '@/global variables/apiClient';
import type {
  TournamentListingSearchParamsType,
  TournamentListResponseType,
} from '@/modules/tournament-listing/types/tournamentsListingTypes';

export const tournamentsListingService = {
  async fetchTournaments(searchParams: TournamentListingSearchParamsType) {
    const response = await apiClient.get<TournamentListResponseType>('/tournaments', {
      params: searchParams,
    });
    return response.data;
  },
};
