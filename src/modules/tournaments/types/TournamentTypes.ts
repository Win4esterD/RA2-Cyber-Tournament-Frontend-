import type { RankTypeEnum } from '@/modules/profile';

export enum BracketTypeEnum {
  SINGLE_ELIMINATION = 'SINGLE_ELIMINATION',
  DOUBLE_ELIMINATION = 'DOUBLE_ELIMINATION',
}

export enum TournamentStatusTypeEnum {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  FINISHED = 'FINISHED',
  CANCELLED = 'CANCELLED',
}

export type CreateTournamentParamsType = {
  title: string;
  description: string;
  startDate: Date;
  bracketsFormat: BracketTypeEnum;
  streamUrl: string | null;
  rules: string | null;
};

export type TournamentType = {
  id: number;
  title: string;
  description: string;
  startDate: string;
  status: TournamentStatusTypeEnum;
  bracketsFormat: BracketTypeEnum;
  streamUrl: null | string;
  createdAt: string;
  updatedAt: string;
  userId: number;
  bracketsWereCreated: boolean;
  rules: null | string;
  creator: {
    name: string;
  };
  numberOfParticipants: number;
};

export type UserParticipantType = { id: number; name: string; rank: RankTypeEnum };

export type UpdateTournamentType = Pick<
  TournamentType,
  'title' | 'description' | 'startDate' | 'rules' | 'streamUrl'
>;

export enum MatchStatusTypeEnum {
  PENDING = 'PENDING',
  READY = 'READY',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
}

export enum TournamentStageTypeEnum {
  REGULAR = 'REGULAR',
  FINALS = 'FINALS',
}

export type TournamentMatch = {
  id: number;
  tournamentId: number;
  roundNumber: number;
  status: MatchStatusTypeEnum;
  playerAId: null | number;
  playerBId: null | number;
  playerAPoints: number;
  playerBPoints: number;
  playerAIsBYE: boolean;
  playerBIsBYE: boolean;
  matchIndex: number;
  winnerUserId: number | null;
  winsRequired: number;
  tournamentStage: TournamentStageTypeEnum;
  playerA: {
    name: string;
  } | null;
  playerB: { name: string } | null;
};

export type UpdatePlayerPointsRequestType = {
  playerAPoints: number;
  playerBPoints: number;
};

export type UpdateNumberOfRequiredWinsInRoundRequestType = {
  requiredWins: number;
  roundNumber: number;
};
