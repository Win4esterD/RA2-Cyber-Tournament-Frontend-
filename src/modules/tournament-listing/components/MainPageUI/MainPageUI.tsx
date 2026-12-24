'use client';
import { MainPageBanner } from '@/modules/tournament-listing/components/MainPageBanner/MainPageBanner';
import { TournamentFilter } from '@/modules/tournament-listing/components/TournamentFilter/TournamentFilter';
import { TournamentGrid } from '@/modules/tournament-listing/components/TournamentGrid/TournamentGrid';
import { useTournamentsList } from '@/modules/tournament-listing/hooks/useTournamentsList';
import { useState, useEffect, useCallback } from 'react';
import type { TournamentListingSearchParamsType } from '@/modules/tournament-listing/types/tournamentsListingTypes';
import { useErrorStore } from '@/modules/shared/stores/ErrorStore';
import { TournamentListPagination } from '@/modules/tournament-listing/components/TournamentListPagination/TournamentListPagination';
import { Loader } from '@/modules/shared/ui/Loader/Loader';
import { EmptyStateForTournamentListing } from '@/modules/tournament-listing/components/EmptyStateForTournamentListing/EmptyStateForTournamentListing';

export function MainPageUI() {
  const [searchParams, setSearchParams] = useState<TournamentListingSearchParamsType>({
    status: 'all',
    query: '',
  });

  const [page, setPage] = useState(1);

  const setError = useErrorStore((state) => state.setError);

  const { data, error, isPending } = useTournamentsList(searchParams, page);
  const totalPages = data?.totalPages;

  const tournaments = data?.tournaments;

  const resetPagination = useCallback(() => {
    setPage(1);
  }, []);

  useEffect(() => {
    if (error) {
      setError(error);
    }
  }, [error, setError]);

  return (
    <div>
      <MainPageBanner />
      {searchParams && (
        <TournamentFilter
          searchParamsGetter={setSearchParams}
          defaultValues={{
            query: searchParams.query,
            status: searchParams.status,
          }}
          resetPagination={resetPagination}
        />
      )}
      {tournaments && <TournamentGrid tournaments={tournaments} />}
      {typeof totalPages === 'number' && totalPages > 1 && (
        <TournamentListPagination page={page} setPage={setPage} totalPages={totalPages} />
      )}
      {isPending && (
        <div className="w-full flex justify-center">
          <Loader className="w-4 h-4" />
        </div>
      )}
      {tournaments && tournaments.length === 0 && <EmptyStateForTournamentListing />}
    </div>
  );
}
