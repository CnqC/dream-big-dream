import { useEffect } from 'react';
import { WeeklyCockpitView } from './features/cockpit/WeeklyCockpitView';
import { TaskInspectorDrawer } from './features/inspector/TaskInspectorDrawer';
import { SourceSplitReaderModal } from './features/reader/SourceSplitReaderModal';
import { TabBar } from './features/shell/TabBar';
import { TopBar } from './features/shell/TopBar';
import { SkillTreeCanvas } from './features/skill-tree/SkillTreeCanvas';
import { CompetencyAndVaultView } from './features/vault/CompetencyAndVaultView';
import { useLearningStore } from './stores/useLearningStore';
import { Toast } from './ui/primitives';

export function App() {
  const initialized = useLearningStore((s) => s.initialized);
  const activeView = useLearningStore((s) => s.activeView);
  const hydrate = useLearningStore((s) => s.hydrate);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return (
    <>
      <TopBar />
      <TabBar />

      {!initialized ? (
        <main className="page focus stack" role="status" aria-label="Đang tải">
          <div className="skel" style={{ height: 40, width: '56%' }} />
          <div className="skel" style={{ height: 228 }} />
          <div className="gap3">
            <div className="skel" style={{ height: 52 }} />
            <div className="skel" style={{ height: 52 }} />
          </div>
        </main>
      ) : (
        <>
          {activeView === 'cockpit' && <WeeklyCockpitView />}
          {activeView === 'skill-tree' && <SkillTreeCanvas />}
          {activeView === 'vault' && <CompetencyAndVaultView />}
        </>
      )}

      <TaskInspectorDrawer />
      <SourceSplitReaderModal />
      <Toast />
    </>
  );
}

export default App;
