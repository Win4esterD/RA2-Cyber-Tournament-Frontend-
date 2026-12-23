'use client';

import type { TournamentType } from '@/modules/tournaments';
import { Link } from '@/i18n/navigation';
import { LuCalendar, LuUser, LuUsers } from 'react-icons/lu';
import { TournamentStatusTypeEnum } from '@/modules/tournaments/types/TournamentTypes';
import type { LocaleTypeEnum } from '@/i18n/types/LocaleTypeEnum';
import { useTranslations } from 'next-intl';

const stylesOfBadge = {
  COMPLETED:
    'text-[10px] px-2.5 py-1 rounded-full border font-semibold uppercase tracking-wide bg-cyan-500/20 text-cyan-300 border-cyan-400/50',
  ONGOING:
    'text-[10px] px-2.5 py-1 rounded-full border font-semibold uppercase tracking-wide bg-yellow-600/15 text-yellow-400 border-yellow-600/30',
  REGISTRATION:
    'text-[10px] px-2.5 py-1 rounded-full border font-semibold uppercase tracking-wide bg-green-600/15 text-green-400 border-green-600/30',
};

type TournamentCardProps = {
  tournament: TournamentType;
  locale: LocaleTypeEnum;
};

export function TournamentCard({ tournament, locale }: TournamentCardProps) {
  const t = useTranslations('tournamentCard');
  const {
    id,
    bracketsFormat,
    title,
    description,
    startDate,
    creator,
    numberOfParticipants,
    bracketsWereCreated,
    status,
  } = tournament;

  const determineTournamentStatus = () => {
    if (status === TournamentStatusTypeEnum.FINISHED) {
      return 'COMPLETED';
    }

    if (bracketsWereCreated) {
      return 'ONGOING';
    }

    if (!bracketsWereCreated) {
      return 'REGISTRATION';
    }
  };

  const tournamentStatus = determineTournamentStatus();

  return (
    <Link
      href={`/tournaments/${id}`}
      className="group bg-[#0d1219] border border-[#1e2733] rounded-xl p-5 hover:border-red-600/40 transition-all hover:shadow-[0_0_20px_-4px_rgba(220,38,38,0.2)]"
    >
      <div className="flex items-start justify-between mb-4">
        {tournamentStatus && (
          <span className={stylesOfBadge[tournamentStatus]}>
            {t(`status.${tournamentStatus}`)}
          </span>
        )}
        <span className="text-[10px] px-2 py-1 rounded bg-[#161d28] text-slate-400 font-medium">
          {bracketsFormat}
        </span>
      </div>
      <h3 className="text-lg font-bold mb-2 group-hover:text-red-400 transition-colors">
        {title}
      </h3>
      <p className="text-sm text-slate-500 mb-4 line-clamp-2 min-h-10">{description}</p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 pt-4 border-t border-[#1e2733]">
        <span className="flex items-center gap-1.5">
          <LuCalendar className="w-3.5 h-3.5" />
          {new Date(startDate).toLocaleDateString(locale, {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </span>
        <span className="flex items-center gap-1.5 min-w-0">
          <LuUser className="w-3.5 h-3.5" />
          {creator.name}
        </span>
        <span className="flex items-center gap-1.5">
          <LuUsers className="w-3.5 h-3.5" />
          {t('players', { count: numberOfParticipants })}
        </span>
      </div>
    </Link>
  );
}
