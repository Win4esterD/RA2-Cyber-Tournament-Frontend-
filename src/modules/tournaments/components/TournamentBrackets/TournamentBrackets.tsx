import { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import type { TournamentMatch } from '@/modules/tournaments/types/TournamentTypes';
import { MatchTableBlock } from '@/modules/tournaments/components/MatchTableBlock/MatchTableBlock';
import { useChangeNumberOfRequiredWinsInRoundMutation } from '@/modules/tournaments/hooks/useChangeNumberOfRequiredWinsInRoundMutation';
import { useTournamentsStore } from '@/modules/tournaments/TournamentsStore';

type TournamentBracketsPropsType = {
  matches: TournamentMatch[];
  tournamentId: number;
};

type RoundDataType = {
  matches: TournamentMatch[];
  winsRequired: number;
};

type TableObjType = Record<number, RoundDataType>;

export function TournamentBrackets({
  matches,
  tournamentId,
}: TournamentBracketsPropsType) {
  const t = useTranslations('tournaments.brackets');
  const { mutate } = useChangeNumberOfRequiredWinsInRoundMutation(tournamentId);
  const isHost = useTournamentsStore((state) => state.isUserHost);

  const changeNumberOfRequiredWinsInRound = (
    requiredWins: number,
    roundNumber: number,
  ) => {
    mutate({ tournamentId, requiredWins, roundNumber });
  };

  const roundEntries = useMemo(() => {
    const tableObj: TableObjType = {};

    matches.forEach((match) => {
      if (!tableObj[match.roundNumber]) {
        tableObj[match.roundNumber] = {
          matches: [],
          winsRequired: match.winsRequired,
        };
      }

      tableObj[match.roundNumber].matches.push(match);
    });

    return Object.entries(tableObj);
  }, [matches]);

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex items-stretch gap-6">
        {roundEntries.map(
          ([roundNumber, { matches: roundMatches, winsRequired }], roundIdx) => {
            const isLastRound = roundIdx === roundEntries.length - 1;
            const matchPairs: TournamentMatch[][] = [];

            for (let i = 0; i < roundMatches.length; i += 2) {
              matchPairs.push(roundMatches.slice(i, i + 2));
            }
            return (
              <div key={roundNumber} className="flex w-56 shrink-0 flex-col">
                <div className="mb-2 flex h-6 items-center justify-center gap-2">
                  <span className="whitespace-nowrap text-[10px] uppercase tracking-widest text-slate-600">
                    {t('round', { number: roundNumber })}
                  </span>
                  {isHost ? (
                    <select
                      className="bg-[#161d28] border border-[#1e2733] rounded px-1.5 py-0.5 text-[10px] text-slate-300 outline-none focus:border-red-600/50"
                      title={t('winsRequiredTitle')}
                      defaultValue={winsRequired}
                      onChange={(e) => {
                        const requiredWins = parseInt(e.currentTarget.value);
                        changeNumberOfRequiredWinsInRound(
                          requiredWins,
                          parseInt(roundNumber),
                        );
                      }}
                    >
                      {[1, 2, 3, 4, 5].map((count) => (
                        <option key={count} value={count}>
                          {t('firstToOption', { count })}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className="bg-[#161d28] border border-[#1e2733] rounded px-1.5 py-0.5 text-[10px] text-slate-300 outline-none focus:border-red-600/50">
                      {t('firstToOption', { count: winsRequired })}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-around">
                  {isLastRound
                    ? roundMatches.map((match) => (
                        <div key={match.id} className="flex flex-1 items-center py-1.5">
                          <div className="w-full">
                            <MatchTableBlock bracketsType="WB" match={match} />
                          </div>
                        </div>
                      ))
                    : matchPairs.map((pair) => (
                        <div key={pair[0].id} className="relative flex flex-1 flex-col">
                          {pair.length === 2 ? (
                            <>
                              <div className="relative flex flex-1 items-center py-1.5">
                                <div className="w-full">
                                  <MatchTableBlock bracketsType="WB" match={pair[0]} />
                                </div>
                                <div className="pointer-events-none absolute -right-3 top-1/2 bottom-0 w-3 border-t border-r border-red-900/60" />
                              </div>
                              <div className="relative flex flex-1 items-center py-1.5">
                                <div className="w-full">
                                  <MatchTableBlock bracketsType="WB" match={pair[1]} />
                                </div>
                                <div className="pointer-events-none absolute -right-3 top-0 bottom-1/2 w-3 border-b border-r border-red-900/60" />
                              </div>
                              <div className="pointer-events-none absolute -right-6 top-1/2 w-3 border-t border-red-900/60" />
                            </>
                          ) : (
                            <div className="relative flex flex-1 items-center py-1.5">
                              <div className="w-full">
                                <MatchTableBlock bracketsType="WB" match={pair[0]} />
                              </div>
                              <div className="pointer-events-none absolute -right-6 top-1/2 w-6 border-t border-red-900/60" />
                            </div>
                          )}
                        </div>
                      ))}
                </div>
              </div>
            );
          },
        )}
      </div>
    </div>
  );
}
