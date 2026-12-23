'use client';
import { MainPageBanner } from '@/modules/tournament-listing/components/MainPageBanner/MainPageBanner';
import { TournamentFilter } from '@/modules/tournament-listing/components/TournamentFilter/TournamentFilter';
import { TournamentGrid } from '@/modules/tournament-listing/components/TournamentGrid/TournamentGrid';
import { useTournamentsList } from '@/modules/tournament-listing/hooks/useTournamentsList';
import { useState } from 'react';
import type { TournamentListingSearchParamsType } from '@/modules/tournament-listing/types/tournamentsListingTypes';
import { useErrorStore } from '@/modules/shared/stores/ErrorStore';
import { useEffect } from 'react';

export function MainPageUI() {
  const [searchParams, setSearchParams] = useState<TournamentListingSearchParamsType>({
    status: 'all',
    query: '',
  });

  const setError = useErrorStore((state) => state.setError);

  const { data, error } = useTournamentsList(searchParams);
  const tournaments = data?.tournaments;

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
        />
      )}
      {tournaments && <TournamentGrid tournaments={tournaments} />}
    </div>
  );
}
