'use client';
import ReactPaginate from 'react-paginate';
import { useTranslations } from 'next-intl';

type TournamentListPaginationPropsType = {
  page: number;
  setPage: (page: number) => void;
  totalPages: number;
};

export function TournamentListPagination({
  page,
  setPage,
  totalPages,
}: TournamentListPaginationPropsType) {
  const t = useTranslations('tournamentListing.pagination');

  return (
    <ReactPaginate
      forcePage={page - 1}
      breakLabel="..."
      nextLabel={t('next')}
      onPageChange={({ selected }) => setPage(selected + 1)}
      pageRangeDisplayed={5}
      pageCount={totalPages}
      previousLabel={t('previous')}
      renderOnZeroPageCount={null}
      className="flex flex-wrap items-center justify-center gap-2 mt-8"
      pageLinkClassName="flex items-center gap-1 px-3 py-2 rounded-lg text-sm bg-[#0d1219] border border-[#1e2733] text-slate-400 hover:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors hover:cursor-pointer"
      activeLinkClassName="flex items-center justify-center w-9 h-9 rounded-lg text-sm font-medium transition-colors bg-red-600 text-white"
      previousLinkClassName="flex items-center gap-1 px-3 py-2 rounded-lg text-sm bg-[#0d1219] border border-[#1e2733] text-slate-400 hover:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors hover:cursor-pointer"
      nextLinkClassName="flex items-center gap-1 px-3 py-2 rounded-lg text-sm bg-[#0d1219] border border-[#1e2733] text-slate-400 hover:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors hover:cursor-pointer"
      disabledClassName="opacity-40 cursor-not-allowed"
      disabledLinkClassName="flex items-center gap-1 px-3 py-2 rounded-lg text-sm bg-[#0d1219] border border-[#1e2733] text-slate-400 hover:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors pointer-events-none"
    />
  );
}
