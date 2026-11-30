'use client';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { useState } from 'react';

export function TournamentTabs() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  console.log("Sello");

  return (
    <Tabs selectedIndex={selectedIndex}>
      <TabList>
        <Tab onClick={() => setSelectedIndex(0)}>Title 1</Tab>
        <Tab onClick={() => setSelectedIndex(1)}>Title 2</Tab>
      </TabList>

      <TabPanel>
        <h2>Any content 1</h2>
      </TabPanel>
      <TabPanel>
        <h2>Any content 2</h2>
      </TabPanel>
    </Tabs>
  );
}
