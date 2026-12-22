export type TournamentStatusFilterType = 'all' | 'registration' | 'ongoing' | 'completed';

export type TournamentListingSearchParamsType = {
  status?: TournamentStatusFilterType;
  query?: string;
};
