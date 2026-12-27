import React, { useState } from 'react';
import { AppProvider, useAppState, type TabId } from './engine/useAppState';
import { AppShell } from './components/layout/AppShell';
import { MapView } from './views/MapView';
import { LessonView } from './views/LessonView';
import { PracticeView } from './views/PracticeView';
import { SandboxView } from './views/SandboxView';
import { ShotbookView } from './views/ShotbookView';
import { VaultView } from './views/VaultView';
import { ScenarioModal } from './views/ScenarioModal';
import { SettingsModal } from './views/SettingsModal';

const StudioApp: React.FC = () => {
  const { state } = useAppState();
  const [tab, setTab] = useState<TabId>('map');
  const [activeLesson, setActiveLesson] = useState<{ id: string; testOut: boolean } | null>(null);
  const [autoRefill, setAutoRefill] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [scenarioOpen, setScenarioOpen] = useState(!state.onboarded);

  const openLesson = (id: string, isTestOut = false) => {
    setActiveLesson({ id, testOut: isTestOut });
  };

  const goRefill = () => {
    setActiveLesson(null);
    setAutoRefill(true);
    setTab('practice');
  };

  const selectTab = (next: TabId) => {
    setAutoRefill(false);
    setActiveLesson(null);
    setTab(next);
  };

  return (
    <AppShell
      activeTab={tab}
      onSelectTab={selectTab}
      onOpenSettings={() => setSettingsOpen(true)}
      hideNav={!!activeLesson}
    >
      {activeLesson ? (
        <LessonView
          lessonId={activeLesson.id}
          isTestOut={activeLesson.testOut}
          onExit={() => setActiveLesson(null)}
          onGoRefill={goRefill}
        />
      ) : tab === 'map' ? (
        <MapView onOpenLesson={openLesson} onOpenScenario={() => setScenarioOpen(true)} />
      ) : tab === 'practice' ? (
        <PracticeView autoRefill={autoRefill} />
      ) : tab === 'sandbox' ? (
        <SandboxView />
      ) : tab === 'shotbook' ? (
        <ShotbookView />
      ) : (
        <VaultView />
      )}

      {scenarioOpen && (
        <ScenarioModal isOnboarding={!state.onboarded} onClose={() => setScenarioOpen(false)} />
      )}

      {settingsOpen && (
        <SettingsModal
          onClose={() => setSettingsOpen(false)}
          onOpenScenario={() => setScenarioOpen(true)}
        />
      )}
    </AppShell>
  );
};

export default function App() {
  return (
    <AppProvider>
      <StudioApp />
    </AppProvider>
  );
}
