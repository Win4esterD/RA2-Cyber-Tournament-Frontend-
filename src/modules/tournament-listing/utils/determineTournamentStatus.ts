import { TournamentStatusTypeEnum } from '@/modules/tournaments/types/TournamentTypes';

export function determineTournamentStatus(
  status: TournamentStatusTypeEnum,
  bracketsWereCreated: boolean,
) {
  if (status === TournamentStatusTypeEnum.FINISHED) {
    return 'COMPLETED';
  }

  if (bracketsWereCreated) {
    return 'ONGOING';
  }

  return 'REGISTRATION';
}
