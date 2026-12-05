import type { StoryObj, Meta } from '@storybook/nextjs-vite';
import { MatchTableBlock } from '@/modules/tournaments/components/MatchTableBlock/MatchTableBlock';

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
    roundNumber: 1,
    winsRequired: 3,
    playerAName: 'Alff',
    playerBName: 'Kike',
    playerAIsBYE: false,
    playerBIsBYE: false,
    playerAPoints: 0,
    playerBPoints: 0,
  },
} satisfies Story;
