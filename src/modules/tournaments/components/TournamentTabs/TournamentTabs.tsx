'use client';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { useState } from 'react';
import {
  LuGitBranch,
  LuFileText,
  LuUsers,
  LuListOrdered,
  LuMessageSquare,
} from 'react-icons/lu';
import type { TournamentType } from '@/modules/tournaments/types/TournamentTypes';

const baseClassName =
  'flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap';

const notSelectedClassName = `${baseClassName} border-transparent text-slate-500 hover:text-slate-300 cursor-pointer`;

const selectedClassName = `${baseClassName} !border-red-500 !text-red-400 focus:outline-none`;

type TournamentTabsPropsType = {
  tournament?: TournamentType;
};

export function TournamentTabs({ tournament }: TournamentTabsPropsType) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  return (
    <Tabs
      selectedIndex={selectedIndex}
      onSelect={(index: number) => setSelectedIndex(index)}
      selectedTabClassName={selectedClassName}
      defaultFocus={true}
    >
      <TabList className="flex gap-1 mb-6 border-b border-[#1e2733] overflow-x-auto ">
        <Tab className={notSelectedClassName}>
          <LuGitBranch className="w-4 h-4" />
          Brackets
        </Tab>
        <Tab className={notSelectedClassName}>
          <LuFileText className="w-4 h-4" />
          Rules
        </Tab>
        <Tab className={notSelectedClassName}>
          <LuUsers className="w-4 h-4" />
          Participants
        </Tab>
        <Tab className={notSelectedClassName}>
          <LuListOrdered className="w-4 h-4" />
          Leaders
        </Tab>
        <Tab className={notSelectedClassName}>
          <LuMessageSquare className="w-4 h-4" />
          Chat
        </Tab>
      </TabList>

      <TabPanel>
        {!tournament?.bracketsWereCreated && (
          <div className="text-center py-20 text-slate-500">
            <div>
              <LuGitBranch className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>The bracket has not been generated yet.</p>
            </div>
          </div>
        )}
      </TabPanel>
      <TabPanel>
        <div className="bg-[#0d1219] border border-[#1e2733] rounded-xl p-6 lg:p-8">
          <p className="text-sm text-slate-400 whitespace-pre-wrap leading-relaxed max-w-3xl">
            {tournament?.rules}
          </p>
        </div>
      </TabPanel>
      <TabPanel>
        <h2>Participants content 3</h2>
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
