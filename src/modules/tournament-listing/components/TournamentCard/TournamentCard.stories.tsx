import type { StoryObj, Meta } from '@storybook/nextjs-vite';
import { TournamentCard } from '@/modules/tournament-listing/components/TournamentCard/TournamentCard';
import {
  TournamentStatusTypeEnum,
  BracketTypeEnum,
} from '@/modules/tournaments/types/TournamentTypes';
import { LocaleTypeEnum } from '@/i18n/types/LocaleTypeEnum';

const meta = {
  component: TournamentCard,
  decorators: [
    (Story) => (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TournamentCard>;

export default meta;

type Story = StoryObj<typeof meta>;

const mockTournament = {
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
};

export const Primary = {
  args: {
    tournament: mockTournament,
    locale: LocaleTypeEnum.EN,
  },
} satisfies Story;

export const RegistrationStatus = {
  args: {
    tournament: {
      ...mockTournament,
      bracketsWereCreated: false,
    },
    locale: LocaleTypeEnum.EN,
  },
};
