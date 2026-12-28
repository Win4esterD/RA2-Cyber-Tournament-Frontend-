'use client';
import { MainPageBanner } from '@/modules/tournament-listing/components/MainPageBanner/MainPageBanner';
import { TournamentFilter } from '@/modules/tournament-listing/components/TournamentFilter/TournamentFilter';
import { TournamentGrid } from '@/modules/tournament-listing/components/TournamentGrid/TournamentGrid';
import { TournamentListPagination } from '@/modules/tournament-listing/components/TournamentListPagination/TournamentListPagination';
import { Loader } from '@/modules/shared/ui/Loader/Loader';
import { useTournamentListingSearchParams } from '@/modules/tournament-listing/hooks/useTournamentListingSearchParams';

export function MainPageUI() {
  const {
    page,
    setPage,
    searchParams,
    setSearchParams,
    isPending,
    isPlaceholderData,
    resetPagination,
    totalPages,
    tournaments,
  } = useTournamentListingSearchParams();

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
      {tournaments && (
        <TournamentGrid tournaments={tournaments} isPlaceholderData={isPlaceholderData} />
      )}
      {typeof totalPages === 'number' && totalPages > 1 && (
        <TournamentListPagination page={page} setPage={setPage} totalPages={totalPages} />
      )}
      {isPending && (
        <div className="w-full flex justify-center">
          <Loader className="w-4 h-4" />
        </div>
      )}
    </div>
  );
}
