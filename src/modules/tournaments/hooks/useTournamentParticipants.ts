import type { ErrorResponseType } from '@/modules/shared/global_types/ErrorResponseType';
import { useQuery } from '@tanstack/react-query';
import { tournamentService } from '@/modules/tournaments/services/tournamentsService';
import type { UserParticipantType } from '@/modules/tournaments/types/TournamentTypes';
import { tournamentQueryKeys } from '@/modules/tournaments/consts';

const { tournament, participants } = tournamentQueryKeys;

export function useTournamentParticipantsQuery(tournamentId: number) {
  return useQuery<UserParticipantType[], ErrorResponseType>({
    queryKey: [tournament, tournamentId, participants],
    queryFn: () => tournamentService.getTournamentParticipantsUsernames(tournamentId),
    staleTime: 0,
    refetchOnMount: 'always',
  });
}
