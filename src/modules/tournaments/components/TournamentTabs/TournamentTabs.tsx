import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  LuGitBranch,
  LuFileText,
  LuUsers,
  LuListOrdered,
  LuMessageSquare,
} from 'react-icons/lu';
import type { TournamentType } from '@/modules/tournaments/types/TournamentTypes';
import { TournamentBracketsTabPanel } from '@/modules/tournaments/components/TournamentBracketsTabPanel/TournamentBracketsTabPanel';
import { TournamentParticipantsTabPanel } from '@/modules/tournaments/components/TournamentParticipantsTabPanel/TournamentParticipantsTabPanel';

const baseClassName =
  'flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap';

const notSelectedClassName = `${baseClassName} border-transparent text-slate-500 hover:text-slate-300 cursor-pointer`;

const selectedClassName = `${baseClassName} !border-red-500 !text-red-400 focus:outline-none`;

type TournamentTabsPropsType = {
  tournament?: TournamentType;
};

export function TournamentTabs({ tournament }: TournamentTabsPropsType) {
  const t = useTranslations('tournaments.tabs');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tournamentId = tournament?.id;
  return (
    <Tabs
      selectedIndex={selectedIndex}
      onSelect={(index: number) => setSelectedIndex(index)}
      selectedTabClassName={selectedClassName}
      defaultFocus={true}
    >
      <TabList className="w-full flex flex-wrap gap-1 mb-6 border-b border-[#1e2733] ">
        <Tab className={notSelectedClassName}>
          <LuGitBranch className="w-4 h-4" />
          {t('brackets')}
        </Tab>
        <Tab className={notSelectedClassName}>
          <LuFileText className="w-4 h-4" />
          {t('rules')}
        </Tab>
        <Tab className={notSelectedClassName}>
          <LuUsers className="w-4 h-4" />
          {t('participants')}
        </Tab>
        <Tab className={notSelectedClassName}>
          <LuListOrdered className="w-4 h-4" />
          {t('leaders')}
        </Tab>
        <Tab className={notSelectedClassName}>
          <LuMessageSquare className="w-4 h-4" />
          {t('chat')}
        </Tab>
      </TabList>

      <TabPanel>
        <TournamentBracketsTabPanel
          bracketsWereCreated={tournament?.bracketsWereCreated}
        />
      </TabPanel>
      <TabPanel>
        <div className="bg-[#0d1219] border border-[#1e2733] rounded-xl p-6 lg:p-8">
          <p className="text-sm text-slate-400 whitespace-pre-wrap leading-relaxed max-w-3xl">
            {tournament?.rules}
          </p>
        </div>
      </TabPanel>
      <TabPanel>
        {tournamentId && <TournamentParticipantsTabPanel tournamentId={tournamentId} />}
      </TabPanel>
      <TabPanel>
        <h2>Leaders content 3</h2>
      </TabPanel>
      <TabPanel>
        <h2>Chat content 3</h2>
      </TabPanel>
    </Tabs>
  );
}
