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

const notSelected =
  'flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap border-transparent text-slate-500 hover:text-slate-300';

export function TournamentTabs() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  return (
    <Tabs
      selectedIndex={selectedIndex}
      onSelect={(index: number) => setSelectedIndex(index)}
      selectedTabClassName="flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap border-red-500 text-red-400"
      defaultFocus={true}
    >
      <TabList className="flex gap-1 mb-6 border-b border-[#1e2733] overflow-x-auto ">
        <Tab className={notSelected}>
          <LuGitBranch className="w-4 h-4" />
          Brackets
        </Tab>
        <Tab className={notSelected}>
          <LuFileText className="w-4 h-4" />
          Rules
        </Tab>
        <Tab className={notSelected}>
          <LuUsers className="w-4 h-4" />
          Participants
        </Tab>
        <Tab className={notSelected}>
          <LuListOrdered className="w-4 h-4" />
          Leaders
        </Tab>
        <Tab className={notSelected}>
          <LuMessageSquare className="w-4 h-4" />
          Chat
        </Tab>
      </TabList>

      <TabPanel>
        <h2>Brackets content 1</h2>
      </TabPanel>
      <TabPanel>
        <h2>Rules content 2</h2>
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
