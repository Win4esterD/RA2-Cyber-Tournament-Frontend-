import { useTranslations } from 'next-intl';
import { LuGitBranch } from 'react-icons/lu';
import { useTournamentMatches } from '@/modules/tournaments/hooks/useTournamentMatches';
import { useTournamentQuery } from '@/modules/tournaments/hooks/useTournamentQuery';

type TournamentBracketsTabPropsType = {
  tournamentId: number;
};

export function TournamentBracketsTabPanel({
  tournamentId,
}: TournamentBracketsTabPropsType) {
  const t = useTranslations('tournaments.bracketsTab');

  const { data: tournament, isFetching } = useTournamentQuery(tournamentId);
  const bracketsWereCreated = tournament?.bracketsWereCreated;

  useTournamentMatches(tournamentId, Boolean(bracketsWereCreated) && !isFetching);

  return !bracketsWereCreated ? (
    <div className="text-center py-20 text-slate-500">
      <div>
        <LuGitBranch className="w-12 h-12 mx-auto mb-4 opacity-30" />
        <p>{t('notGenerated')}</p>
      </div>
    </div>
  ) : (
    <div>{t('placeholder')}</div>
  );
}
