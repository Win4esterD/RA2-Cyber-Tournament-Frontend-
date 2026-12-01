import type { StoryObj, Meta } from '@storybook/nextjs-vite';
import { EditTournamentForm } from '@/modules/tournaments/components/EditTournamentForm/EditTournamentForm';

const meta = {
  component: EditTournamentForm,
} satisfies Meta<typeof EditTournamentForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary = {
  args: {
    defaultValues: {
      title: 'Red Alert 2',
      description: "Win4ester's tournament",
      rules: 'Best rules ever',
      startDate: new Date().toLocaleDateString(),
      streamUrl: 'https://twitch.tv',
    },
    submitHandler: (values) => console.log(values),
  },
} satisfies Story;
