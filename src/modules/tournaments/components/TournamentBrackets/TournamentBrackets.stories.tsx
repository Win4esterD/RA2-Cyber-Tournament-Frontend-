import type { StoryObj, Meta } from '@storybook/nextjs-vite';
import { TournamentBrackets } from '@/modules/tournaments/components/TournamentBrackets/TournamentBrackets';

const meta = {
  component: TournamentBrackets,
} satisfies Meta<typeof TournamentBrackets>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary = {} satisfies Story;
