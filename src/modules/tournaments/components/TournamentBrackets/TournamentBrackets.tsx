import type { ReactElement } from 'react';
import type { TournamentMatch } from '@/modules/tournaments/types/TournamentTypes';
import { MatchTableBlock } from '@/modules/tournaments/components/MatchTableBlock/MatchTableBlock';

type TournamentBracketsPropsType = {
  matches: TournamentMatch[];
};

// Используем ReactElement[] для массива готовых JSX-компонентов
type TableObjType = Record<number, ReactElement[]>;

export function TournamentBrackets({ matches }: TournamentBracketsPropsType) {
  const tableRendered = () => {
    // Явно указываем тип TableObjType для пустого объекта
    const tableObj: TableObjType = {};

    matches.forEach((match) => {
      // Если массива для этого раунда ещё нет — инициализируем его
      if (!tableObj[match.roundNumber]) {
        tableObj[match.roundNumber] = [];
      }

      tableObj[match.roundNumber].push(
        <MatchTableBlock
          key={match.id}
          bracketsType={'WB'}
          playerAName={match.playerA?.name || ''}
          playerBName={match.playerB?.name || ''}
          playerAIsBYE={match.playerAIsBYE}
          playerBIsBYE={match.playerBIsBYE}
          playerAPoints={match.playerAPoints}
          playerBPoints={match.playerBPoints}
          roundNumber={match.roundNumber}
          winsRequired={match.winsRequired}
        />,
      );
    });

    return tableObj;
  };

  const rounds = tableRendered();
  console.log(rounds);

  return (
    <div>
      <div className="flex items-stretch gap-6">
        {Object.entries(rounds).map(([roundNumber, matchComponents]) => (
          <div key={roundNumber} className="flex w-56 shrink-0 flex-col">
            {matchComponents}
          </div>
        ))}
      </div>
    </div>
  );
}
