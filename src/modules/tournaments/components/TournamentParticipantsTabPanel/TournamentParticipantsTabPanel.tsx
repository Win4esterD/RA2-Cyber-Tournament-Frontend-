import { useTournamentParticipantsQuery } from '@/modules/tournaments/hooks/useTournamentParticipants';
import { UserMiniCard } from '@/modules/shared/ui/UserMiniCard/UserMiniCard';
import { useErrorStore } from '@/modules/shared/stores/ErrorStore';
import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Loader } from '@/modules/shared/ui/Loader/Loader';

type TournamentParticipantsTabPanel = {
  tournamentId: number;
};

export function TournamentParticipantsTabPanel({
  tournamentId,
}: TournamentParticipantsTabPanel) {
  const t = useTranslations('tournaments.participantsTab');
  const {
    data: participants,
    error,
    isPending,
  } = useTournamentParticipantsQuery(tournamentId);
  const setError = useErrorStore((state) => state.setError);

  useEffect(() => {
    if (error) {
      setError(error);
    }
  }, [error, setError]);

  if (isPending) {
    return (
      <div className="flex justify-center items-center">
        <Loader className="w-8 h-8" />
      </div>
    );
  }

  if (error) {
    return <div>{t('fetchError')}</div>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {participants?.map((participant) => (
        <div
          key={participant.id}
          className="bg-[#0d1219] border border-[#1e2733] rounded-lg p-4 flex items-center gap-3"
        >
          <UserMiniCard
            link={`/users/${participant.id}`}
            name={participant.name}
            rank={participant.rank}
          />
        </div>
      ))}
    </div>
  );
}
