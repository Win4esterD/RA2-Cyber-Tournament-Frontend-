import { LuArrowUpDown } from 'react-icons/lu';
import type { TournamentType } from '@/modules/tournaments';

type TournamentListTablePropsType = {
  tournaments: TournamentType[];
};

export function TournamentListTable({ tournaments }: TournamentListTablePropsType) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-[#1e2733] bg-[#0a0e14]">
            <th className="px-4 py-3.5 text-left text-[11px] uppercase tracking-wider font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                Tournament
                <LuArrowUpDown className="w-3 h-3" />
              </span>
            </th>
            <th className="px-4 py-3.5 text-left text-[11px] uppercase tracking-wider font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                Format <LuArrowUpDown className="w-3 h-3" />
              </span>
            </th>
            <th className="px-4 py-3.5 text-left text-[11px] uppercase tracking-wider font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                Status <LuArrowUpDown className="w-3 h-3" />
              </span>
            </th>
            <th className="px-4 py-3.5 text-left text-[11px] uppercase tracking-wider font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                Date <LuArrowUpDown className="w-3 h-3" />
              </span>
            </th>
          </tr>
        </thead>
      </table>
    </div>
  );
}
