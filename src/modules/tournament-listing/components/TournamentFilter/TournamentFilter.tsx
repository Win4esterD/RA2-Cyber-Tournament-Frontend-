'use client';
import { Input } from '@/modules/shared/ui/Input/Input';
import { useForm, useWatch } from 'react-hook-form';
import { LuSearch } from 'react-icons/lu';
import { useTranslations } from 'next-intl';
import type { TournamentStatusFilterType } from '@/modules/tournament-listing/types/tournamentsListingTypes';
import { useTournamentsList } from '@/modules/tournament-listing/hooks/useTournamentsList';
import {
  useTournamentsListSchema,
  type TournamentsListSchemaType,
} from '@/modules/tournament-listing/schemas/useTournamentsListSchema';
import { zodResolver } from '@hookform/resolvers/zod';

const activeButtonStyle =
  'px-4 py-2.5 rounded-lg text-sm font-medium transition-colors bg-red-600 text-white';

const inactiveButtonStyle =
  'px-4 py-2.5 rounded-lg text-sm font-medium transition-colors bg-[#0d1219] border border-[#1e2733] text-slate-400 hover:text-slate-200';

export function TournamentFilter() {
  const tournamentListSchema = useTournamentsListSchema();

  const t = useTranslations('filter');
  const { control, setValues } = useForm<TournamentsListSchemaType>({
    defaultValues: {
      tournamentName: '',
      tournamentStatus: 'all',
    },
    resolver: zodResolver(tournamentListSchema),
  });

  const tournamentStatus = useWatch({ control, name: 'tournamentStatus' });
  const tournamentName = useWatch({ control, name: 'tournamentName' });

  useTournamentsList({
    status: tournamentStatus,
    query: tournamentName,
  });

  const setTournamentStatusFilter = (status: TournamentStatusFilterType) => {
    setValues({ tournamentStatus: status });
  };

  const setActiveButtonStyles = (buttonName: TournamentStatusFilterType) => {
    return buttonName === tournamentStatus ? activeButtonStyle : inactiveButtonStyle;
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <div className="w-full">
        <Input
          controllerProps={{ name: 'tournamentName', control }}
          Icon={LuSearch}
          placeholder={t('searchPlaceholder')}
        />
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => setTournamentStatusFilter('all')}
          className={setActiveButtonStyles('all')}
        >
          {t('tournamentStatus.all')}
        </button>
        <button
          onClick={() => setTournamentStatusFilter('registration')}
          className={setActiveButtonStyles('registration')}
        >
          {t('tournamentStatus.registration')}
        </button>
        <button
          onClick={() => setTournamentStatusFilter('ongoing')}
          className={setActiveButtonStyles('ongoing')}
        >
          {t('tournamentStatus.ongoing')}
        </button>
        <button
          onClick={() => setTournamentStatusFilter('completed')}
          className={setActiveButtonStyles('completed')}
        >
          {t('tournamentStatus.completed')}
        </button>
      </div>
    </div>
  );
}
