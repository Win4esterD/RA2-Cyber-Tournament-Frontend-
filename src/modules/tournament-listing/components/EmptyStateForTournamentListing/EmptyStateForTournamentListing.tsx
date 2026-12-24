import { LuTrophy } from 'react-icons/lu';

export function EmptyStateForTournamentListing() {
  return (
    <div className="text-center py-20 text-slate-500">
      <div className="flex justify-center">
        <div className="flex flex-col justify-center items-center">
          <LuTrophy className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p>No tournaments found</p>
        </div>
      </div>
    </div>
  );
}
