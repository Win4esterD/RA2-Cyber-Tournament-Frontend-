'use client';
import { useTranslations } from 'next-intl';
import type { TournamentType } from '@/modules/tournaments';
import { Link } from '@/i18n/navigation';
import { LuCalendar } from 'react-icons/lu';
import { stylesOfBadge } from '@/modules/tournament-listing/consts';
import { determineTournamentStatus } from '@/modules/tournament-listing/utils/determineTournamentStatus';
import type { LocaleTypeEnum } from '@/i18n/types/LocaleTypeEnum';
import { useRouter } from '@/i18n/navigation';

type TournamentListTableRowPropsType = {
  tournament: TournamentType;
  locale: LocaleTypeEnum;
};

export function TournamentListTableRow({
  tournament,
  locale,
}: TournamentListTableRowPropsType) {
  const t = useTranslations('tournamentCard');
  const { push } = useRouter();
  const {
    id,
    title,
    description,
    bracketsFormat,
    status,
    startDate,
    bracketsWereCreated,
  } = tournament;

  const tournamentStatus = determineTournamentStatus(status, bracketsWereCreated);

  return (
    <tr
      onClick={() => push(`/tournament/${id}`)}
      className="border-b border-[#1e2733] last:border-0 hover:bg-[#161d28] transition-colors group hover:cursor-pointer"
    >
      <td className="px-4 py-4">
        <Link href={`/tournament/${id}`}>
          <div className="font-medium text-slate-100 group-hover:text-red-400 transition-colors">
            {title}
          </div>
          <div className="text-xs text-slate-500 line-clamp-1 mt-0.5">{description}</div>
        </Link>
      </td>
      <td className="px-4 py-4">
        <span className="text-xs px-2 py-1 rounded bg-[#161d28] text-slate-400 font-medium whitespace-nowrap">
          {bracketsFormat}
        </span>
      </td>
      <td className="px-4 py-4">
        {tournamentStatus && (
          <span className={stylesOfBadge[tournamentStatus]}>
            {t(`status.${tournamentStatus}`)}
          </span>
        )}
      </td>
      <td className="px-4 py-4 text-sm text-slate-400 whitespace-nowrap">
        <span className="flex items-center gap-1.5">
          <LuCalendar className="w-3.5 h-3.5" />
          {new Date(startDate).toLocaleDateString(locale, {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </span>
      </td>
    </tr>
  );
}
