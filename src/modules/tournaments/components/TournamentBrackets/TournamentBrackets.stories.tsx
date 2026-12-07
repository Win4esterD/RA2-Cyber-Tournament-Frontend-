import type { StoryObj, Meta } from '@storybook/nextjs-vite';
import { TournamentBrackets } from '@/modules/tournaments/components/TournamentBrackets/TournamentBrackets';
import type { TournamentMatch } from '@/modules/tournaments/types/TournamentTypes';
import {
  MatchStatusTypeEnum,
  TournamentStageTypeEnum,
} from '@/modules/tournaments/types/TournamentTypes';

const meta = {
  component: TournamentBrackets,
} satisfies Meta<typeof TournamentBrackets>;

export default meta;

type Story = StoryObj<typeof meta>;

const { COMPLETED, IN_PROGRESS, PENDING } = MatchStatusTypeEnum;
const { REGULAR, FINALS } = TournamentStageTypeEnum;

const mockTournamentMatches: TournamentMatch[] = [
  {
    id: 211,
    tournamentId: 1,
    roundNumber: 1,
    status: COMPLETED,
    playerAId: 5,
    playerBId: null,
    playerAPoints: 0,
    playerBPoints: 0,
    playerAIsBYE: false,
    playerBIsBYE: true,
    matchIndex: 0,
    winnerUserId: 5,
    winsRequired: 5,
    tournamentStage: REGULAR,
    playerA: {
      name: 'Zhasulan',
    },
    playerB: null,
  },
  {
    id: 212,
    tournamentId: 1,
    roundNumber: 1,
    status: IN_PROGRESS,
    playerAId: 4,
    playerBId: 1,
    playerAPoints: 0,
    playerBPoints: 0,
    playerAIsBYE: false,
    playerBIsBYE: false,
    matchIndex: 1,
    winnerUserId: null,
    winsRequired: 5,
    tournamentStage: REGULAR,
    playerA: {
      name: 'Decks',
    },
    playerB: {
      name: 'Comandnate',
    },
  },
  {
    id: 213,
    tournamentId: 1,
    roundNumber: 1,
    status: IN_PROGRESS,
    playerAId: 7,
    playerBId: 6,
    playerAPoints: 0,
    playerBPoints: 0,
    playerAIsBYE: false,
    playerBIsBYE: false,
    matchIndex: 2,
    winnerUserId: null,
    winsRequired: 5,
    tournamentStage: REGULAR,
    playerA: {
      name: 'Gamzat',
    },
    playerB: {
      name: 'Cuervo',
    },
  },
  {
    id: 214,
    tournamentId: 1,
    roundNumber: 1,
    status: IN_PROGRESS,
    playerAId: 3,
    playerBId: 2,
    playerAPoints: 0,
    playerBPoints: 0,
    playerAIsBYE: false,
    playerBIsBYE: false,
    matchIndex: 3,
    winnerUserId: null,
    winsRequired: 5,
    tournamentStage: REGULAR,
    playerA: {
      name: 'AlexeyK',
    },
    playerB: {
      name: 'Win4ester',
    },
  },
  {
    id: 215,
    tournamentId: 1,
    roundNumber: 2,
    status: PENDING,
    playerAId: 5,
    playerBId: null,
    playerAPoints: 0,
    playerBPoints: 0,
    playerAIsBYE: false,
    playerBIsBYE: false,
    matchIndex: 0,
    winnerUserId: null,
    winsRequired: 5,
    tournamentStage: REGULAR,
    playerA: {
      name: 'Zhasulan',
    },
    playerB: null,
  },
  {
    id: 216,
    tournamentId: 1,
    roundNumber: 2,
    status: PENDING,
    playerAId: null,
    playerBId: null,
    playerAPoints: 0,
    playerBPoints: 0,
    playerAIsBYE: false,
    playerBIsBYE: false,
    matchIndex: 1,
    winnerUserId: null,
    winsRequired: 5,
    tournamentStage: REGULAR,
    playerA: null,
    playerB: null,
  },
  {
    id: 217,
    tournamentId: 1,
    roundNumber: 3,
    status: PENDING,
    playerAId: null,
    playerBId: null,
    playerAPoints: 0,
    playerBPoints: 0,
    playerAIsBYE: false,
    playerBIsBYE: false,
    matchIndex: 0,
    winnerUserId: null,
    winsRequired: 5,
    tournamentStage: FINALS,
    playerA: null,
    playerB: null,
  },
];

export const Primary = {
  args: {
    matches: mockTournamentMatches,
  },
} satisfies Story;
