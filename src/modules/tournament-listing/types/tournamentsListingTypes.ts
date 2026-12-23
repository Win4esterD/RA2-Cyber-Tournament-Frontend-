import type { TournamentType } from '@/modules/tournaments/';

export type TournamentStatusFilterType = 'all' | 'registration' | 'ongoing' | 'completed';

export type TournamentListingSearchParamsType = {
  status?: TournamentStatusFilterType;
  query?: string;
};

export type TournamentListResponseType = {
  tournaments: TournamentType[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};
