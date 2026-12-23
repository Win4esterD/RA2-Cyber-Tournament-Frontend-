import type { StoryObj, Meta } from '@storybook/nextjs-vite';
import { TournamentGrid } from '@/modules/tournament-listing/components/TournamentGrid/TournamentGrid';
import { TournamentStatusTypeEnum } from '@/modules/tournaments/types/TournamentTypes';
import { BracketTypeEnum } from '@/modules/tournaments/types/TournamentTypes';

const meta = {
  component: TournamentGrid,
} satisfies Meta<typeof TournamentGrid>;

export default meta;

type Story = StoryObj<typeof meta>;

const mockTournaments = [
  {
    id: 1,
    title: 'Soy Comandante CheGuevara, el grande',
    description: 'Aqui, se queda la clara La entranable transparencia',
    startDate: '2027-12-13T00:00:00.000Z',
    status: TournamentStatusTypeEnum.ACTIVE,
    bracketsFormat: BracketTypeEnum.SINGLE_ELIMINATION,
    streamUrl: '',
    createdAt: '2026-11-10T19:33:40.627Z',
    updatedAt: '2026-12-21T12:17:59.006Z',
    userId: 1,
    bracketsWereCreated: true,
    rules: 'Guerra guerilla',
    creator: {
      name: 'Comandnate',
    },
    numberOfParticipants: 7,
  },
];

export const Primary = {
  args: {
    tournaments: mockTournaments,
  },
  
} satisfies Story;
