'use client';
import { LuTrophy } from 'react-icons/lu';
import { useRouter } from '@/i18n/navigation';
import { TournamentFilter } from '@/modules/tournament-listing/components/TournamentFilter/TournamentFilter';

export function TournamentTablePageUI() {
  const { push } = useRouter();
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="text-[11px] uppercase tracking-[0.3em] text-red-400 font-bold mb-2">
            All tournaments
          </div>
          <h1 className="text-2xl lg:text-3xl font-bold">Tournament table</h1>
        </div>
        <button
          onClick={() => push('create-tournament/')}
          className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-5 py-2.5 rounded-lg font-medium transition-colors text-sm"
        >
          <LuTrophy className="w-4 h-4" />
          Create tournament
        </button>
      </div>
      {/* <TournamentFilter /> */}
    </div>
  );
}
