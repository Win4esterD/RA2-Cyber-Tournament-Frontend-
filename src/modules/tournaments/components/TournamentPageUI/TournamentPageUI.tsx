'use client';
import { BackButton } from '@/modules/shared/ui/BackButton/BackButton';
import {
  LuPencil,
  LuUserPlus,
  LuPlay,
  LuUser,
  LuUsers,
  LuCalendar,
} from 'react-icons/lu';
import { useTranslations } from 'next-intl';
import type { LocaleTypeEnum } from '@/i18n/types/LocaleTypeEnum';
import { TournamentTabs } from '@/modules/tournaments/components/TournamentTabs/TournamentTabs';
import { useTournamentQuery } from '@/modules/tournaments/hooks/useTournamentQuery';
import { useAuthQuery } from '@/modules/auth';

type TournamentPageUIPropsType = {
  tournamentId: number;
  locale: LocaleTypeEnum;
};

export function TournamentPageUI({ tournamentId, locale }: TournamentPageUIPropsType) {
  const t = useTranslations('tournaments.page');
  const { data: tournament, error } = useTournamentQuery(tournamentId);

  // Check if user is host, to be able to edit tournament
  const { data: userData } = useAuthQuery();
  const userId = userData?.user.id;
  const hostId = tournament?.userId;
  const isHost = userId === hostId;

  if (error) {
    return <div>{t('notFound')}</div>;
  }

  return (
    <div>
      <BackButton text={t('allTournaments')} link="/" />
      <div className="bg-[#0d1219] border border-[#1e2733] rounded-xl p-6 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[10px] px-2.5 py-1 rounded-full border font-semibold uppercase tracking-wide text-green-400 bg-green-600/15 border-green-600/30">
                {t('registration')}
              </span>
              <span className="text-[10px] px-2 py-1 rounded bg-[#161d28] text-slate-400 font-medium uppercase">
                {tournament?.bracketsFormat}
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-bold mb-2">{tournament?.title}</h1>
            <p className="text-slate-400 text-sm mb-3 max-w-2xl">
              {tournament?.description}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <LuUser className="w-3.5 h-3.5" />
                {tournament?.creator.name}
              </span>
              <span className="flex items-center gap-1.5">
                <LuUsers className="w-3.5 h-3.5" />
                {tournament?.numberOfParticipants}
              </span>
              <span className="flex items-center gap-1.5">
                <LuCalendar className="w-3.5 h-3.5" />
                {tournament?.startDate &&
                  new Date(tournament?.startDate).toLocaleDateString(locale, {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
              </span>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            {isHost && (
              <button className="border border-[#1e2733] hover:border-red-600/40 hover:cursor-pointer  text-slate-300 hover:text-red-400 px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors disabled:cursor-not-allowed">
                <LuPencil className="w-4 h-4" />
                {t('edit')}
              </button>
            )}
            <button className="bg-green-600 hover:bg-green-500 hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2">
              <LuUserPlus className="w-4 h-4" />
              {t('join')}
            </button>
            <button className="bg-red-600 hover:bg-red-500 hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2">
              <LuPlay className="w-4 h-4" />
              {t('generateBrackets')}
            </button>
          </div>
        </div>
      </div>
      <TournamentTabs tournament={tournament} />
    </div>
  );
}
