'use client';
import type { TournamentType } from '@/modules/tournaments';
import { TournamentCard } from '@/modules/tournament-listing/components/TournamentCard/TournamentCard';
import { useParams } from 'next/navigation';
import type { LocaleTypeEnum } from '@/i18n/types/LocaleTypeEnum';
import { EmptyStateForTournamentListing } from '@/modules/tournament-listing/components/EmptyStateForTournamentListing/EmptyStateForTournamentListing';

type TournamentGridPropsType = {
  tournaments: TournamentType[];
  isPlaceholderData?: boolean;
};

export function TournamentGrid({
  tournaments,
  isPlaceholderData = false,
}: TournamentGridPropsType) {
  const { locale } = useParams();

  if (tournaments.length > 0) {
    return (
      <div
        className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 ${isPlaceholderData ? 'opacity-60' : ''}`}
      >
        {tournaments.map((tournament) => (
          <TournamentCard
            key={tournament.id}
            tournament={tournament}
            locale={locale as LocaleTypeEnum}
          />
        ))}
      </div>
    );
  }

  return <EmptyStateForTournamentListing />;
}
