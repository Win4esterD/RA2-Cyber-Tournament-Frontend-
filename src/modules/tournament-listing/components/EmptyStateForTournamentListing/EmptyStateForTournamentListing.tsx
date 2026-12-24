'use client';
import { LuTrophy } from 'react-icons/lu';
import { useTranslations } from 'next-intl';

export function EmptyStateForTournamentListing() {
  const t = useTranslations('tournamentListing');

  return (
    <div className="text-center py-20 text-slate-500">
      <div className="flex justify-center">
        <div className="flex flex-col justify-center items-center">
          <LuTrophy className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p>{t('emptyState')}</p>
        </div>
      </div>
    </div>
  );
}
