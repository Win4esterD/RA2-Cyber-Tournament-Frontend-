'use client';
import { LuPlus } from 'react-icons/lu';
import { useRouter } from '@/i18n/navigation';

export function MainPageBanner() {
  const { push } = useRouter();
  return (
    <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-[#1a0a0a] via-[#0d1219] to-[#0a0e14] border border-[#1e2733] p-8 lg:p-12 mb-8">
      <div className="relative">
        <div className="text-[11px] uppercase tracking-[0.3em] text-red-400 font-bold mb-3">
          Command & Conquer · Red Alert 2
        </div>
        <h1 className="text-3xl lg:text-5xl font-bold mb-3 leading-tight">
          Tournament arena
          <br />
          <span className="bg-linear-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
            for commanders
          </span>
        </h1>
        <p className="text-slate-400 max-w-xl mb-6">
          Create tournaments, battle in Single and Double Elimination brackets, track your
          stats and climb the leaderboard.
        </p>
      </div>
      <button
        onClick={() => push('/create-tournament')}
        className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-lg font-medium transition-colors"
      >
        <LuPlus className="w-4 h-4" />
        Create tournament
      </button>
    </div>
  );
}
