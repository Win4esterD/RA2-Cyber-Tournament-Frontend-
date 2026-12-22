import { z } from 'zod';
import { useTranslations } from 'next-intl';
import type { TournamentStatusFilterType } from '@/modules/tournament-listing/types/tournamentsListingTypes';

const TOURNAMENT_STATUS_FILTER_VALUES: readonly [
  TournamentStatusFilterType,
  ...TournamentStatusFilterType[],
] = ['all', 'registration', 'ongoing', 'completed'];

export function useTournamentsListSchema() {
  const t = useTranslations('errors');

  return z.object({
    tournamentName: z.string({ message: t('mustBeString') }),
    tournamentStatus: z.enum(TOURNAMENT_STATUS_FILTER_VALUES),
  });
}

export type TournamentsListSchemaType = z.infer<
  ReturnType<typeof useTournamentsListSchema>
>;
