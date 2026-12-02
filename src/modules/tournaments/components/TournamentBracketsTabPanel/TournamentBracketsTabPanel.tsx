import { useTranslations } from 'next-intl';
import { LuGitBranch } from 'react-icons/lu';

type TournamentBracketsTabPropsType = {
  bracketsWereCreated?: boolean;
};

export function TournamentBracketsTabPanel({
  bracketsWereCreated,
}: TournamentBracketsTabPropsType) {
  const t = useTranslations('tournaments.bracketsTab');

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
