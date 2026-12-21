import { MainPageBanner } from '@/modules/tournament-listing/components/MainPageBanner/MainPageBanner';
import { TournamentFilter } from '@/modules/tournament-listing/components/TournamentFilter/TournamentFilter';

export function MainPageUI() {
  return (
    <div>
      <MainPageBanner />
      <TournamentFilter />
    </div>
  );
}
