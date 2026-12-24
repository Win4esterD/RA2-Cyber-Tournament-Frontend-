import type { StoryObj, Meta } from '@storybook/nextjs-vite';
import { TournamentGrid } from '@/modules/tournament-listing/components/TournamentGrid/TournamentGrid';
import { mockTournaments } from '@/modules/tournament-listing/components/TournamentGrid/mockTournaments';

const meta = {
  component: TournamentGrid,
} satisfies Meta<typeof TournamentGrid>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary = {
  args: {
    tournaments: mockTournaments,
  },
} satisfies Story;
