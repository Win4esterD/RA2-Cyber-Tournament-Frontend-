import { z } from 'zod';
import { useTranslations } from 'next-intl';

export function useSubmitPlayerPointsSchema() {
  const t = useTranslations('errors');

  return z
    .object({
      playerAPoints: z
        .number({ error: t('enterNumber') })
        .int(t('pointsMustBeInteger'))
        .min(0, t('pointsCannotBeNegative')),
      playerBPoints: z
        .number({ error: t('enterNumber') })
        .int(t('pointsMustBeInteger'))
        .min(0, t('pointsCannotBeNegative')),
      winsRequired: z
        .number({ error: t('enterNumber') })
        .int(t('winsRequiredMustBeInteger'))
        .min(1, t('winsRequiredMin', { min: 1 })),
    })
    .superRefine((data, ctx) => {
      if (data.playerAPoints > data.winsRequired) {
        ctx.addIssue({
          code: 'custom',
          path: ['playerAPoints'],
          message: t('playerAPointsMax', { max: data.winsRequired }),
        });
      }

      if (data.playerBPoints > data.winsRequired) {
        ctx.addIssue({
          code: 'custom',
          path: ['playerBPoints'],
          message: t('playerBPointsMax', { max: data.winsRequired }),
        });
      }

      if (
        data.playerAPoints === data.winsRequired &&
        data.playerBPoints === data.winsRequired
      ) {
        ctx.addIssue({
          code: 'custom',
          path: ['playerBPoints'],
          message: t('bothPlayersCannotReachWins', { max: data.winsRequired }),
        });
      }
    });
}

export type SubmitPlayerPointsFormValues = z.infer<
  ReturnType<typeof useSubmitPlayerPointsSchema>
>;
