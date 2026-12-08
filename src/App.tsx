import { useEffect } from 'react';
import { WorkbenchHeader } from './features/workbench/WorkbenchHeader';
import { WeeklyCockpitView } from './features/cockpit/WeeklyCockpitView';
import { SkillTreeCanvas } from './features/skill-tree/SkillTreeCanvas';
import { CompetencyAndVaultView } from './features/vault/CompetencyAndVaultView';
import { TaskInspectorDrawer } from './features/inspector/TaskInspectorDrawer';
import { SourceSplitReaderModal } from './features/reader/SourceSplitReaderModal';
import { useLearningStore } from './stores/useLearningStore';

export function App() {
  const initialized = useLearningStore((s) => s.initialized);
  const activeView = useLearningStore((s) => s.activeView);
  const hydrate = useLearningStore((s) => s.hydrate);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--fg-primary)' }}
    >
      <WorkbenchHeader />

      <main className="flex-1 w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {!initialized ? (
          <div
            className="py-16 text-center rounded-xl border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--fg-secondary)',
            }}
            role="status"
          >
            Đang nạp lộ trình 24 tuần và kho nguồn tài liệu đã cào từ bộ nhớ cục bộ...
          </div>
        ) : (
          <>
            {activeView === 'cockpit' && <WeeklyCockpitView />}
            {activeView === 'skill-tree' && <SkillTreeCanvas />}
            {activeView === 'vault' && <CompetencyAndVaultView />}
          </>
        )}
      </main>

      <footer
        className="border-t py-5 px-4 sm:px-6 lg:px-8 text-sm"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-surface)',
          color: 'var(--fg-muted)',
        }}
      >
        <div className="max-w-[1380px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <span>
            DreamBigDream — AI Agent Engineering Learning OS (Personal Workforce v0.1 → v1.0)
          </span>
          <span className="font-mono-code text-xs">
            Offline-First Dexie + GitHub Actions CI/CD Sync
          </span>
        </div>
      </footer>

      <TaskInspectorDrawer />
      <SourceSplitReaderModal />
    </div>
  );
}

export default App;
