import { environmentManager } from '@tanstack/react-query';
import { apiClient, BASE_URL } from '@/global variables/apiClient';
import type {
  CreateTournamentParamsType,
  TournamentType,
  UpdateTournamentType,
  TournamentMatch,
  UpdatePlayerPointsRequestType,
  UpdateNumberOfRequiredWinsInRoundRequestType,
} from '@/modules/tournaments/types/TournamentTypes';
import type { ErrorResponseType } from '@/modules/shared/global_types/ErrorResponseType';
import type { UserParticipantType } from '@/modules/tournaments/types/TournamentTypes';

export const tournamentService = {
  async createTournament(tournamentData: CreateTournamentParamsType) {
    const response = await apiClient.post<TournamentType>(
      '/tournaments/create',
      tournamentData,
    );
    return response.data;
  },

  async getTournament(tournamentId: number): Promise<TournamentType> {
    const fetchOptions: RequestInit = environmentManager.isServer()
      ? { next: { revalidate: 3600 } }
      : { cache: 'no-store' };

    const response = await fetch(`${BASE_URL}/tournaments/${tournamentId}`, fetchOptions);

    if (!response.ok) {
      const errorJson: ErrorResponseType = await response.json();
      throw errorJson;
    }

    return (await response.json()) as TournamentType;
  },

  async getTournamentParticipantsUsernames(tournamentId: number) {
    const response = await apiClient.get<UserParticipantType[]>(
      `/tournaments/${tournamentId}/participants/users`,
    );
    return response.data;
  },

  async updateTournament(tournamentId: number, data: UpdateTournamentType) {
    const response = await apiClient.patch<TournamentType>(
      `/tournaments/${tournamentId}`,
      data,
    );
    return response.data;
  },

  async createSingleEliminationBrackets(tournamentId: number, winsRequired?: number) {
    const response = await apiClient.post<TournamentMatch[]>(
      `tournaments/${tournamentId}/matches/create-single-elimination-brackets/`,
      { winsRequired },
    );

    return response.data;
  },

  async getTournamentMatches(tournamentId: number) {
    const response = await apiClient.get<TournamentMatch[]>(
      `/tournaments/${tournamentId}/matches`,
    );
    return response.data;
  },

  async updatePlayerPoints(
    tournamentId: number,
    matchId: number,
    data: UpdatePlayerPointsRequestType,
  ) {
    const response = await apiClient.patch<TournamentMatch>(
      `/tournaments/${tournamentId}/matches/${matchId}`,
      data,
    );

    return response.data;
  },

  async generateSingleEliminationBrackets(tournamentId: number) {
    const response = await apiClient.post(
      `tournaments/${tournamentId}/matches/create-single-elimination-brackets`,
    );
    return response.data;
  },

  async changeNumberOfRequiredWinsInRound(
    tournamentId: number,
    data: UpdateNumberOfRequiredWinsInRoundRequestType,
  ) {
    const response = await apiClient.patch(
      `tournaments/${tournamentId}/matches/change-number-of-required-wins-in-round`,
      data,
    );
    return response.data;
  },
};
