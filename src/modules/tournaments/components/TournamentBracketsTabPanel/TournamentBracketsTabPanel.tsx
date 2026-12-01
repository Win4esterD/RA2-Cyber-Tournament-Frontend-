import { LuGitBranch } from 'react-icons/lu';

type TournamentBracketsTabPropsType = {
  bracketsWereCreated?: boolean;
};

export function TournamentBracketsTabPanel({
  bracketsWereCreated,
}: TournamentBracketsTabPropsType) {
  return !bracketsWereCreated ? (
    <div className="text-center py-20 text-slate-500">
      <div>
        <LuGitBranch className="w-12 h-12 mx-auto mb-4 opacity-30" />
        <p>The bracket has not been generated yet.</p>
      </div>
    </div>
  ) : (
    <div>Here will be brackets</div>
  );
}
