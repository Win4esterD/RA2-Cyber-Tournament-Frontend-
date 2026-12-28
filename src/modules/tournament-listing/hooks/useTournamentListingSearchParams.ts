import { useState, useCallback, useEffect } from 'react';
import type { TournamentListingSearchParamsType } from '@/modules/tournament-listing/types/tournamentsListingTypes';
import { useErrorStore } from '@/modules/shared/stores/ErrorStore';
import { useTournamentsList } from '@/modules/tournament-listing/hooks/useTournamentsList';

export function useTournamentListingSearchParams() {
  const [searchParams, setSearchParams] = useState<TournamentListingSearchParamsType>({
    status: 'all',
    query: '',
  });

  const [page, setPage] = useState(1);

  const setError = useErrorStore((state) => state.setError);

  const { data, error, isPending, isPlaceholderData } = useTournamentsList(
    searchParams,
    page,
  );
  const totalPages = data?.totalPages;

  const tournaments = data?.tournaments;

  const resetPagination = useCallback(() => {
    setPage(1);
  }, [setPage]);

  useEffect(() => {
    if (error) {
      setError(error);
    }
  }, [error, setError]);

  return {
    searchParams,
    setSearchParams,
    page,
    setPage,
    isPending,
    isPlaceholderData,
    totalPages,
    tournaments,
    resetPagination,
  };
}
