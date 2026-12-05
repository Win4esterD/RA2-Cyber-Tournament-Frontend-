import { LuPen } from 'react-icons/lu';
import { useState } from 'react';

type MatchTableBlockPropsType = {
  bracketsType: 'WB' | 'LB';
  roundNumber: number;
  winsRequired: number;
  playerAName: string | null;
  playerBName: string | null;
  playerAIsBYE: boolean;
  playerBIsBYE: boolean;
  playerAPoints: number;
  playerBPoints: number;
};

export function MatchTableBlock({
  bracketsType,
  roundNumber,
  winsRequired,
  playerAName,
  playerBName,
  playerAIsBYE,
  playerBIsBYE,
  playerAPoints,
  playerBPoints,
}: MatchTableBlockPropsType) {
  const [isForm, setIsForm] = useState(false);

  const setFormHandler = () => {
    setIsForm(!isForm);
  };

  const determinePlayerData = (playerName: string | null, playerIsBYE: boolean) => {
    if (playerIsBYE) return 'BYE';
    if (!playerName) return 'TBD';

    return playerName;
  };

  const playerA = determinePlayerData(playerAName, playerAIsBYE);
  const playerB = determinePlayerData(playerBName, playerBIsBYE);

  return (
    <div className="bg-[#0d1219] border rounded-lg p-3 w-56 transition-all border-[#1e2733]">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
            {bracketsType} · {`R ${roundNumber}`}
          </span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#161d28] text-slate-400">
            {`First to ${winsRequired}`}
          </span>
        </div>
        {!isForm && (
          <button className="hover:cursor-pointer">
            <LuPen className="w-3.5 h-3.5" onClick={setFormHandler} />
          </button>
        )}
      </div>
      {!isForm ? (
        <div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 px-2 py-1.5 rounded text-slate-300">
              <div className="w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center text-[9px]">
                {playerAName ? playerA[0] : '?'}
              </div>
              <span className="flex-1 text-xs truncate font-medium">{playerA}</span>
              <span className="text-sm font-bold tabular-nums">{playerAPoints}</span>
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 px-2 py-1.5 rounded text-slate-300">
              <div className="w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center text-[9px]">
                {playerBName ? playerB[0] : '?'}
              </div>
              <span className="flex-1 text-xs truncate font-medium">{playerB}</span>
              <span className="text-sm font-bold tabular-nums">{playerBPoints}</span>
            </div>
          </div>
        </div>
      ) : (
        <div>Form mode</div>
      )}
    </div>
  );
}
