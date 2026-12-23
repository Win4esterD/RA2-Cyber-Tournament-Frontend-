'use client';
import { MainPageBanner } from '@/modules/tournament-listing/components/MainPageBanner/MainPageBanner';
import { TournamentFilter } from '@/modules/tournament-listing/components/TournamentFilter/TournamentFilter';
import { TournamentGrid } from '@/modules/tournament-listing/components/TournamentGrid/TournamentGrid';
import { useTournamentsList } from '@/modules/tournament-listing/hooks/useTournamentsList';
import { useState } from 'react';
import type { TournamentListingSearchParamsType } from '@/modules/tournament-listing/types/tournamentsListingTypes';

export function MainPageUI() {
  const [searchParams, setSearchParams] = useState<TournamentListingSearchParamsType>({
    status: 'all',
    query: '',
  });

  const { data } = useTournamentsList(searchParams);
  const tournaments = data?.tournaments;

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
