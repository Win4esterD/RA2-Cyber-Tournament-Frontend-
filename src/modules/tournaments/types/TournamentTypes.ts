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
  createdAt: Date;
  updatedAt: Date;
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

enum MatchStatusEnum {
  PENDING = 'PENFIND',
  READY = 'READY',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
}

enum TournamentStageEnum {
  REGULAR = 'REGULAR',
  FINALS = 'FINALS',
}

export type TournamentMatch = {
  id: number;
  tournamentId: number;
  roundNumber: number;
  status: MatchStatusEnum;
  playerAId: number;
  playerBId: null | number;
  playerAPoints: number;
  playerBPoints: number;
  playerAIsBYE: boolean;
  playerBIsBYE: boolean;
  matchIndex: number;
  winnerUserId: number;
  winsRequired: number;
  tournamentStage: TournamentStageEnum;
  playerA: {
    name: string;
  };
  playerB: { name: string } | null;
};
