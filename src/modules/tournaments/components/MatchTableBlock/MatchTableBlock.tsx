import { LuPen, LuCheck, LuX } from 'react-icons/lu';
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
  const [isForm, setIsForm] = useState(true);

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
            <LuPen className="w-3.5 h-3.5" onClick={() => setIsForm(true)} />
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
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="flex-1 text-xs truncate">{playerA}</span>
            <input
              type="number"
              min={0}
              className="w-12 bg-[#0a0e14] border border-[#1e2733] rounded px-2 py-1 text-sm text-center"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="flex-1 text-xs truncate">{playerB}</span>
            <input
              type="number"
              min={0}
              className="w-12 bg-[#0a0e14] border border-[#1e2733] rounded px-2 py-1 text-sm text-center"
            />
          </div>
          <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500">
            <span>Wins to win</span>
            <select className="bg-[#0a0e14] border border-[#1e2733] rounded px-2 py-1 text-sm text-slate-200 outline-none focus:border-red-600/50">
              <option value={1}>1</option>
              <option value={2}>2</option>
              <option value={3}>3</option>
              <option value={4}>4</option>
              <option value={5}>5</option>
            </select>
          </div>
          <div className="flex gap-2 pt-1">
            <button className="flex-1 bg-red-600 hover:bg-red-500 disabled:opacity-40 text-white text-xs py-1.5 rounded flex items-center justify-center gap-1">
              <LuCheck className="w-3 h-3" />
              Save
            </button>
            <button
              onClick={() => setIsForm(false)}
              className="px-2 bg-[#161d28] hover:bg-[#1e2733] text-slate-400 text-xs py-1.5 rounded"
            >
              <LuX className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
