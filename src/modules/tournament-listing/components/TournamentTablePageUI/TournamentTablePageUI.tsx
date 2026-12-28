'use client';
import { useTranslations } from 'next-intl';
import { LuTrophy } from 'react-icons/lu';
import { useRouter } from '@/i18n/navigation';
import { TournamentFilter } from '@/modules/tournament-listing/components/TournamentFilter/TournamentFilter';
import { useTournamentListingSearchParams } from '@/modules/tournament-listing/hooks/useTournamentListingSearchParams';
import { TournamentListTable } from '@/modules/tournament-listing/components/TournamentListTable/TournamentListTable';
import { Loader } from '@/modules/shared/ui/Loader/Loader';
import { TournamentListPagination } from '@/modules/tournament-listing/components/TournamentListPagination/TournamentListPagination';

export function TournamentTablePageUI() {
  const t = useTranslations('tournamentListing.tablePage');
  const { push } = useRouter();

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="text-[11px] uppercase tracking-[0.3em] text-red-400 font-bold mb-2">
            {t('eyebrow')}
          </div>
          <h1 className="text-2xl lg:text-3xl font-bold">{t('title')}</h1>
        </div>
        <button
          onClick={() => push('create-tournament/')}
          className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-5 py-2.5 rounded-lg font-medium transition-colors text-sm"
        >
          <LuTrophy className="w-4 h-4" />
          {t('createTournament')}
        </button>
      </div>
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
        <TournamentListTable
          tournaments={tournaments}
          isPlaceholderData={isPlaceholderData}
        />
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
