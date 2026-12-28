'use client';
import { useTranslations } from 'next-intl';
import { LuArrowUpDown } from 'react-icons/lu';
import type { TournamentType } from '@/modules/tournaments';
import { TournamentListTableRow } from '@/modules/tournament-listing/components/TournamentListTableRow/TournamentListTableRow';
import { useParams } from 'next/navigation';
import type { LocaleTypeEnum } from '@/i18n/types/LocaleTypeEnum';
import { EmptyStateForTournamentListing } from '@/modules/tournament-listing/components/EmptyStateForTournamentListing/EmptyStateForTournamentListing';

type TournamentListTablePropsType = {
  tournaments: TournamentType[];
  isPlaceholderData: boolean;
};

export function TournamentListTable({
  tournaments,
  isPlaceholderData,
}: TournamentListTablePropsType) {
  const t = useTranslations('tournamentListing.table.headers');
  const { locale } = useParams();

  if (tournaments.length === 0) {
    return <EmptyStateForTournamentListing />;
  }

  return (
    <div className="overflow-x-auto">
      <table className={`w-full ${isPlaceholderData ? 'opacity-60' : ''}`}>
        <thead>
          <tr className="border-b border-[#1e2733] bg-[#0a0e14]">
            <th className="px-4 py-3.5 text-left text-[11px] uppercase tracking-wider font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                {t('tournament')}
                <LuArrowUpDown className="w-3 h-3" />
              </span>
            </th>
            <th className="px-4 py-3.5 text-left text-[11px] uppercase tracking-wider font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                {t('format')} <LuArrowUpDown className="w-3 h-3" />
              </span>
            </th>
            <th className="px-4 py-3.5 text-left text-[11px] uppercase tracking-wider font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                {t('status')} <LuArrowUpDown className="w-3 h-3" />
              </span>
            </th>
            <th className="px-4 py-3.5 text-left text-[11px] uppercase tracking-wider font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                {t('date')} <LuArrowUpDown className="w-3 h-3" />
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {tournaments.map((tournament) => (
            <TournamentListTableRow
              key={tournament.id}
              tournament={tournament}
              locale={locale as LocaleTypeEnum}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
