import type { StoryObj, Meta } from '@storybook/nextjs-vite';
import { MatchTableBlock } from '@/modules/tournaments/components/MatchTableBlock/MatchTableBlock';
import {
  TournamentStageTypeEnum,
  MatchStatusTypeEnum,
} from '@/modules/tournaments/types/TournamentTypes';

const meta = {
  component: MatchTableBlock,
  decorators: [
    (Story) => (
      <div className="w-full flex justify-center">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MatchTableBlock>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary = {
  args: {
    bracketsType: 'WB',
    match: {
      id: 1,
      tournamentId: 1,
      roundNumber: 1,
      status: MatchStatusTypeEnum.IN_PROGRESS,
      playerAId: null,
      playerBId: null,
      playerAPoints: 0,
      playerBPoints: 0,
      playerAIsBYE: false,
      playerBIsBYE: false,
      matchIndex: 1,
      winnerUserId: null,
      winsRequired: 3,
      tournamentStage: TournamentStageTypeEnum.REGULAR,
      playerA: {
        name: 'Alff',
      },
      playerB: {
        name: 'Kike',
      },
    },
  },
} satisfies Story;
