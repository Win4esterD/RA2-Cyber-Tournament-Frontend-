import { LuPen, LuCheck, LuX } from 'react-icons/lu';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSubmitPlayerPointsSchema } from '@/modules/tournaments/schemas/useSubmitPlayerPointsSchema';
import type { SubmitPlayerPointsFormValues } from '@/modules/tournaments/schemas/useSubmitPlayerPointsSchema';
import { useUpdatePlayerPointsMutation } from '@/modules/tournaments/hooks/useUpdatePlayerPointsMutation';
import { useTournamentsStore } from '@/modules/tournaments/TournamentsStore';
import {
  MatchStatusTypeEnum,
  type TournamentMatch,
} from '@/modules/tournaments/types/TournamentTypes';

const winnerColorStyle = 'bg-red-600/15 text-red-300';

type MatchTableBlockPropsType = {
  bracketsType: 'WB' | 'LB';
  match: TournamentMatch;
};

export function MatchTableBlock({ bracketsType, match }: MatchTableBlockPropsType) {
  const t = useTranslations('tournaments.matchBlock');
  const [isForm, setIsForm] = useState(false);
  const isHost = useTournamentsStore((state) => state.isUserHost);

  const {
    playerA,
    playerB,
    playerAIsBYE,
    playerBIsBYE,
    playerAPoints,
    playerBPoints,
    tournamentId,
    id: matchId,
    roundNumber,
    winsRequired,
    status,
  } = match;

  const submitPlayerPointsSchema = useSubmitPlayerPointsSchema();

  const isMatchCompleted = status === MatchStatusTypeEnum.COMPLETED;

  const determinePlayerData = (playerName: string | null, playerIsBYE: boolean) => {
    if (playerIsBYE) return 'BYE';
    if (!playerName) return 'TBD';

    return playerName;
  };

  const playerAName = determinePlayerData(playerA?.name || '', playerAIsBYE);
  const playerBName = determinePlayerData(playerB?.name || '', playerBIsBYE);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: { playerAPoints, playerBPoints, winsRequired },
    resolver: zodResolver(submitPlayerPointsSchema),
  });

  const [currentPlayerAPoints, currentPlayerBPoints, currentWinsRequired] = useWatch({
    control,
    name: ['playerAPoints', 'playerBPoints', 'winsRequired'],
  });

  const { mutate } = useUpdatePlayerPointsMutation();

  const onSubmit = (data: SubmitPlayerPointsFormValues) => {
    const { playerAPoints, playerBPoints } = data;
    mutate({ tournamentId, matchId, values: { playerAPoints, playerBPoints } });
    setIsForm(false);
  };

  return (
    <div
      className={`bg-[#0d1219] border rounded-lg p-3 w-56 transition-all ${!isMatchCompleted ? 'border-[#1e2733]' : 'border-red-600/40'}`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
            {bracketsType} · {`R ${roundNumber}`}
          </span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#161d28] text-slate-400">
            {t('firstTo', { count: currentWinsRequired })}
          </span>
        </div>
        {isHost && !isMatchCompleted && !isForm && (
          <button onClick={() => setIsForm(true)} className="hover:cursor-pointer">
            <LuPen className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
      {!isForm ? (
        <div>
          <div className="space-y-1.5">
            <div
              className={`flex items-center gap-2 px-2 py-1.5 rounded ${currentPlayerAPoints === currentWinsRequired || playerBIsBYE ? winnerColorStyle : 'text-slate-300'}`}
            >
              <div className="w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center text-[9px]">
                {playerAName ? playerAName[0] : '?'}
              </div>
              <span className="flex-1 text-xs truncate font-medium">
                {playerAName || '?'}
              </span>
              <span className="text-sm font-bold tabular-nums">
                {currentPlayerAPoints}
              </span>
            </div>
          </div>
          <div className="space-y-1.5">
            <div
              className={`flex items-center gap-2 px-2 py-1.5 rounded ${currentPlayerBPoints === currentWinsRequired || playerAIsBYE ? winnerColorStyle : 'text-slate-300'}`}
            >
              <div className="w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center text-[9px]">
                {playerBName ? playerBName[0] : '?'}
              </div>
              <span className="flex-1 text-xs truncate font-medium">
                {playerBName || '?'}
              </span>
              <span className="text-sm font-bold tabular-nums">
                {currentPlayerBPoints}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <form className="space-y-2" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex items-center gap-2">
            <span className="flex-1 text-xs truncate">{playerAName || 'TBD'}</span>
            <input
              {...register('playerAPoints', { valueAsNumber: true })}
              type="number"
              min={0}
              className="w-12 bg-[#0a0e14] border border-[#1e2733] rounded px-2 py-1 text-sm text-center"
            />
          </div>
          {errors.playerAPoints && (
            <div className="mt-1 text-[10px] leading-tight text-red-500">
              {errors.playerAPoints.message}
            </div>
          )}
          <div className="flex items-center gap-2">
            <span className="flex-1 text-xs truncate">{playerBName || 'TBD'}</span>
            <input
              {...register('playerBPoints', { valueAsNumber: true })}
              type="number"
              min={0}
              className="w-12 bg-[#0a0e14] border border-[#1e2733] rounded px-2 py-1 text-sm text-center"
            />
          </div>
          {errors.playerBPoints && (
            <div className="mt-1 text-[10px] leading-tight text-red-500">
              {errors.playerBPoints.message}
            </div>
          )}
          {/* TODO: ability to change number of required wins in specific match will be added in the future */}
          {/* <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500">
            <span>{t('winsToWin')}</span>
            <select
              {...register('winsRequired', { valueAsNumber: true })}
              className="bg-[#0a0e14] border border-[#1e2733] rounded px-2 py-1 text-sm text-slate-200 outline-none focus:border-red-600/50"
            >
              <option value={1}>1</option>
              <option value={2}>2</option>
              <option value={3}>3</option>
              <option value={4}>4</option>
              <option value={5}>5</option>
            </select>
          </div> */}
          <div className="flex gap-2 pt-1">
            <button
              type="submit"
              className="flex-1 bg-red-600 hover:bg-red-500 disabled:opacity-40 text-white text-xs py-1.5 rounded flex items-center justify-center gap-1"
            >
              <LuCheck className="w-3 h-3" />
              {t('save')}
            </button>
            <button
              type="button"
              onClick={() => setIsForm(false)}
              className="px-2 bg-[#161d28] hover:bg-[#1e2733] text-slate-400 text-xs py-1.5 rounded"
            >
              <LuX className="w-3 h-3" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
