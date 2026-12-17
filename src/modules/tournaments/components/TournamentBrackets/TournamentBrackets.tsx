import type { ReactElement } from 'react';
import { useTranslations } from 'next-intl';
import type { TournamentMatch } from '@/modules/tournaments/types/TournamentTypes';
import { MatchTableBlock } from '@/modules/tournaments/components/MatchTableBlock/MatchTableBlock';

type TournamentBracketsPropsType = {
  matches: TournamentMatch[];
};

// Используем ReactElement[] для массива готовых JSX-компонентов
type TableObjType = Record<number, ReactElement[]>;

export function TournamentBrackets({ matches }: TournamentBracketsPropsType) {
  const t = useTranslations('tournaments.brackets');
  const tableRendered = () => {
    const tableObj: TableObjType = {};

    matches.forEach((match) => {
      if (!tableObj[match.roundNumber]) {
        tableObj[match.roundNumber] = [];
      }

      tableObj[match.roundNumber].push(
        <MatchTableBlock
          key={match.id}
          bracketsType={'WB'}
          // matchId={match.id}
          // tournamentId={match.tournamentId}
          // playerAName={match.playerA?.name || ''}
          // playerBName={match.playerB?.name || ''}
          // playerAIsBYE={match.playerAIsBYE}
          // playerBIsBYE={match.playerBIsBYE}
          // playerAPoints={match.playerAPoints}
          // playerBPoints={match.playerBPoints}
          // roundNumber={match.roundNumber}
          // winsRequired={match.winsRequired}
          match={match}
        />,
      );
    });

    return tableObj;
  };

  const roundEntries = Object.entries(tableRendered());

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex items-stretch gap-6">
        {roundEntries.map(([roundNumber, matchComponents], roundIdx) => {
          const isLastRound = roundIdx === roundEntries.length - 1;
          const matchPairs: ReactElement[][] = [];

          for (let i = 0; i < matchComponents.length; i += 2) {
            matchPairs.push(matchComponents.slice(i, i + 2));
          }

          return (
            <div key={roundNumber} className="flex w-56 shrink-0 flex-col">
              <div className="mb-2 flex h-6 items-center justify-center gap-2">
                <span className="whitespace-nowrap text-[10px] uppercase tracking-widest text-slate-600">
                  {t('round', { number: roundNumber })}
                </span>
                <select
                  className="bg-[#161d28] border border-[#1e2733] rounded px-1.5 py-0.5 text-[10px] text-slate-300 outline-none focus:border-red-600/50"
                  title={t('winsRequiredTitle')}
                >
                  {[1, 2, 3, 4, 5].map((count) => (
                    <option key={count} value={count}>
                      {t('firstToOption', { count })}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-1 flex-col justify-around">
                {isLastRound
                  ? matchComponents.map((match, idx) => (
                      <div key={idx} className="flex flex-1 items-center py-1.5">
                        <div className="w-full">{match}</div>
                      </div>
                    ))
                  : matchPairs.map((pair, pairIdx) => (
                      <div key={pairIdx} className="relative flex flex-1 flex-col">
                        {pair.length === 2 ? (
                          <>
                            <div className="relative flex flex-1 items-center py-1.5">
                              <div className="w-full">{pair[0]}</div>
                              <div className="pointer-events-none absolute -right-3 top-1/2 bottom-0 w-3 border-t border-r border-red-900/60" />
                            </div>
                            <div className="relative flex flex-1 items-center py-1.5">
                              <div className="w-full">{pair[1]}</div>
                              <div className="pointer-events-none absolute -right-3 top-0 bottom-1/2 w-3 border-b border-r border-red-900/60" />
                            </div>
                            <div className="pointer-events-none absolute -right-6 top-1/2 w-3 border-t border-red-900/60" />
                          </>
                        ) : (
                          <div className="relative flex flex-1 items-center py-1.5">
                            <div className="w-full">{pair[0]}</div>
                            <div className="pointer-events-none absolute -right-6 top-1/2 w-6 border-t border-red-900/60" />
                          </div>
                        )}
                      </div>
                    ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
