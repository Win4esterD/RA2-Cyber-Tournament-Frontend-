import * as z from 'zod';
import { useTranslations } from 'next-intl';
import { isFutureDate } from '@/modules/tournaments/schemas/isFutureDate';

export function useEditTournamentSchema() {
  const t = useTranslations('errors');

  return z.object({
    title: z
      .string({ message: t('mustBeString') })
      .trim()
      .min(3, { message: t('tournamentTitleTooShort', { min: 3 }) })
      .max(120, { message: t('tournamentTitleTooLong', { max: 120 }) }),
    description: z
      .string({ message: t('mustBeString') })
      .trim()
      .min(10, { message: t('tournamentDescriptionTooShort', { min: 10 }) })
      .max(2000, { message: t('tournamentDescriptionTooLong', { max: 2000 }) }),

    rules: z
      .string({ message: t('mustBeString') })
      .trim()
      .max(5000, { message: t('tournamentRulesTooLong', { max: 5000 }) }),

    startDate: z
      .string({ message: t('mustBeString') })
      .trim()
      .min(1, { message: t('startDateRequired') })
      .refine((val) => !Number.isNaN(Date.parse(val)), {
        message: t('invalidStartDate'),
      })
      .refine(isFutureDate, {
        message: t('startDateInPast'),
      }),

    streamUrl: z
      .string({ message: t('mustBeString') })
      .trim()
      .refine((val) => val === '' || z.httpUrl().safeParse(val).success, {
        message: t('invalidStreamUrl'),
      })
      .nullable(),
  });
}

export type EditTournamentSchemaType = z.infer<
  ReturnType<typeof useEditTournamentSchema>
>;
