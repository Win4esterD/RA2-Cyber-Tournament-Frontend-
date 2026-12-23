import { useTranslations } from 'next-intl';
import { LuGitBranch } from 'react-icons/lu';
import { useTournamentMatches } from '@/modules/tournaments/hooks/useTournamentMatches';
import { useTournamentQuery } from '@/modules/tournaments/hooks/useTournamentQuery';
import { TournamentBrackets } from '@/modules/tournaments/components/TournamentBrackets/TournamentBrackets';
import { Loader } from '@/modules/shared/ui/Loader/Loader';
import { useErrorStore } from '@/modules/shared/stores/ErrorStore';
import { useEffect } from 'react';

type TournamentBracketsTabPropsType = {
  tournamentId: number;
};

export function TournamentBracketsTabPanel({
  tournamentId,
}: TournamentBracketsTabPropsType) {
  const t = useTranslations('tournaments.bracketsTab');

  const { data: tournament, isFetching } = useTournamentQuery(tournamentId);
  const bracketsWereCreated = tournament?.bracketsWereCreated;

  const {
    data: matches,
    isPending,
    error,
  } = useTournamentMatches(tournamentId, Boolean(bracketsWereCreated) && !isFetching);

  const setError = useErrorStore((state) => state.setError);

  useEffect(() => {
    if (error) {
      setError(error);
    }
  }, [error, setError]);

  return !bracketsWereCreated ? (
    <div className="text-center py-20 text-slate-500">
      <div>
        <LuGitBranch className="w-12 h-12 mx-auto mb-4 opacity-30" />
        <p>{t('notGenerated')}</p>
      </div>
    </div>
  ) : (
    <div>
      {isPending ? (
        <Loader />
      ) : (
        matches && <TournamentBrackets matches={matches} tournamentId={tournamentId} />
      )}
    </div>
  );
}
