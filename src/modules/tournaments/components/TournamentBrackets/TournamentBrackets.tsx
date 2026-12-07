import type { TournamentMatch } from '@/modules/tournaments/types/TournamentTypes';

type TournamentBracketsPropsType = {
  matches: TournamentMatch[];
};

export function TournamentBrackets({ matches }: TournamentBracketsPropsType) {
  console.log(matches);
  return <div>Tournament brackets</div>;
}
