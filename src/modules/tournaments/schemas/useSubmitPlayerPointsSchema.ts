import { z } from 'zod';

export function useSubmitPlayerPointsSchema() {
  return z
    .object({
      playerAPoints: z
        .number({ error: 'Введите число' })
        .int('Очки должны быть целым числом')
        .min(0, 'Очки не могут быть отрицательными'),
      playerBPoints: z
        .number({ error: 'Введите число' })
        .int('Очки должны быть целым числом')
        .min(0, 'Очки не могут быть отрицательными'),
      winsRequired: z
        .number({ error: 'Введите число' })
        .int('Количество побед должно быть целым числом')
        .min(1, 'Минимум 1 победа для матча'),
    })
    .superRefine((data, ctx) => {
      if (data.playerAPoints > data.winsRequired) {
        ctx.addIssue({
          code: 'custom',
          path: ['playerAPoints'],
          message: `Очки игрока A не могут превышать ${data.winsRequired}`,
        });
      }

      if (data.playerBPoints > data.winsRequired) {
        ctx.addIssue({
          code: 'custom',
          path: ['playerBPoints'],
          message: `Очки игрока B не могут превышать ${data.winsRequired}`,
        });
      }

      if (
        data.playerAPoints === data.winsRequired &&
        data.playerBPoints === data.winsRequired
      ) {
        ctx.addIssue({
          code: 'custom',
          path: ['playerBPoints'],
          message: `Оба игрока не могут набрать по ${data.winsRequired} очков`,
        });
      }
    });
}

export type SubmitPlayerPointsFormValues = z.infer<
  ReturnType<typeof useSubmitPlayerPointsSchema>
>;
