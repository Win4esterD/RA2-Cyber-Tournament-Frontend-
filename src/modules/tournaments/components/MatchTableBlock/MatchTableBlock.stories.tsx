import type { StoryObj, Meta } from '@storybook/nextjs-vite';
import { MatchTableBlock } from '@/modules/tournaments/components/MatchTableBlock/MatchTableBlock';
import {
  TournamentStageTypeEnum,
  MatchStatusTypeEnum,
} from '@/modules/tournaments/types/TournamentTypes';
import { useTournamentsStore } from '@/modules/tournaments/TournamentsStore';
import { useEffect } from 'react';

type StoryProps = React.ComponentProps<typeof MatchTableBlock> & {
  isUserHost?: boolean;
};

const initialStoreState = useTournamentsStore.getInitialState();

const meta = {
  component: MatchTableBlock,
  args: {
    isUserHost: false,
  },
  argTypes: {
    isUserHost: {
      control: 'boolean',
      description: 'Флаг хоста турнира из useTournamentsStore',
    },
  },
  decorators: [
    (Story, context) => {
      const isUserHost = context.args.isUserHost ?? false;

      useEffect(() => {
        useTournamentsStore.setState({ isUserHost });

        // Сброс store при размонтировании / переключении истории
        return () => {
          useTournamentsStore.setState(initialStoreState, true);
        };
      }, [isUserHost]);

      return (
        <div className="w-full flex justify-center">
          <Story />
        </div>
      );
    },
  ],
} satisfies Meta<StoryProps>;

export default meta;

type Story = StoryObj<typeof meta>;
export const Primary = {
  args: {
    bracketsType: 'WB',
    isUserHost: true,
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

export const MatchInProgressWithScore = {
  args: {
    bracketsType: 'WB',
    isUserHost: true,
    match: {
      id: 2,
      tournamentId: 1,
      roundNumber: 3,
      status: MatchStatusTypeEnum.IN_PROGRESS,
      playerAId: 5001,
      playerBId: 5002,
      playerAPoints: 2,
      playerBPoints: 1,
      playerAIsBYE: false,
      playerBIsBYE: false,
      matchIndex: 4,
      winnerUserId: null,
      winsRequired: 3,
      tournamentStage: TournamentStageTypeEnum.REGULAR,
      playerA: {
        name: 'Player1',
      },
      playerB: {
        name: 'Player2',
      },
    },
  },
} satisfies Story;

export const CompletedMatch = {
  args: {
    bracketsType: 'WB',
    isUserHost: true,
    match: {
      id: 3,
      tournamentId: 1,
      roundNumber: 4,
      status: MatchStatusTypeEnum.COMPLETED,
      playerAId: 5003,
      playerBId: 5004,
      playerAPoints: 3,
      playerBPoints: 0,
      playerAIsBYE: false,
      playerBIsBYE: false,
      matchIndex: 8,
      winnerUserId: 5003,
      winsRequired: 3,
      tournamentStage: TournamentStageTypeEnum.REGULAR,
      playerA: {
        name: 'Player3',
      },
      playerB: {
        name: 'Player4',
      },
    },
  },
} satisfies Story;

export const ByeMatch = {
  args: {
    bracketsType: 'WB',
    isUserHost: true,
    match: {
      id: 5,
      tournamentId: 1,
      roundNumber: 2,
      status: MatchStatusTypeEnum.IN_PROGRESS,
      playerAId: null,
      playerBId: null,
      playerAPoints: 0,
      playerBPoints: 0,
      playerAIsBYE: true,
      playerBIsBYE: false,
      matchIndex: 2,
      winnerUserId: 5006,
      winsRequired: 3,
      tournamentStage: TournamentStageTypeEnum.REGULAR,
      playerA: {
        name: 'Bye',
      },
      playerB: {
        name: 'Player7',
      },
    },
  },
} satisfies Story;

export const MatchFinishedWithDraw = {
  args: {
    bracketsType: 'WB',
    match: {
      id: 6,
      tournamentId: 1,
      roundNumber: 4,
      status: MatchStatusTypeEnum.COMPLETED,
      playerAId: 5007,
      playerBId: 5008,
      playerAPoints: 2,
      playerBPoints: 2,
      playerAIsBYE: false,
      playerBIsBYE: false,
      matchIndex: 10,
      winnerUserId: null,
      winsRequired: 3,
      tournamentStage: TournamentStageTypeEnum.REGULAR,
      playerA: {
        name: 'Player9',
      },
      playerB: {
        name: 'Player10',
      },
    },
  },
} satisfies Story;

export const QuarterFinalMatch = {
  args: {
    bracketsType: 'WB',
    match: {
      id: 11,
      tournamentId: 1,
      roundNumber: 5,
      status: MatchStatusTypeEnum.IN_PROGRESS,
      playerAId: 5011,
      playerBId: 5012,
      playerAPoints: 1,
      playerBPoints: 1,
      playerAIsBYE: false,
      playerBIsBYE: false,
      matchIndex: 16,
      winnerUserId: null,
      winsRequired: 3,
      tournamentStage: TournamentStageTypeEnum.REGULAR,
      playerA: {
        name: 'QF1Winner',
      },
      playerB: {
        name: 'QF2Winner',
      },
    },
  },
} satisfies Story;

export const FinalMatch = {
  args: {
    bracketsType: 'WB',
    match: {
      id: 13,
      tournamentId: 1,
      roundNumber: 5,
      status: MatchStatusTypeEnum.IN_PROGRESS,
      playerAId: 5021,
      playerBId: 5022,
      playerAPoints: 0,
      playerBPoints: 0,
      playerAIsBYE: false,
      playerBIsBYE: false,
      matchIndex: 17,
      winnerUserId: null,
      winsRequired: 3,
      tournamentStage: TournamentStageTypeEnum.FINALS,
      playerA: {
        name: 'Final Winner',
      },
      playerB: {
        name: 'Runner Up',
      },
    },
  },
} satisfies Story;

export const ConsolationMatch = {
  args: {
    bracketsType: 'LB',
    match: {
      id: 15,
      tournamentId: 2,
      roundNumber: 2,
      status: MatchStatusTypeEnum.IN_PROGRESS,
      playerAId: null,
      playerBId: null,
      playerAPoints: 0,
      playerBPoints: 0,
      playerAIsBYE: true,
      playerBIsBYE: false,
      matchIndex: 3,
      winnerUserId: 5042,
      winsRequired: 3,
      tournamentStage: TournamentStageTypeEnum.REGULAR,
      playerA: {
        name: 'Bye',
      },
      playerB: {
        name: 'PlayerConsolation1',
      },
    },
  },
} satisfies Story;
