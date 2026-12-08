import { lazy, Suspense, useEffect } from 'react';
import { TaskInspectorDrawer } from './features/inspector/TaskInspectorDrawer';
import { JourneyView } from './features/journey/JourneyView';
import { LibraryView } from './features/library/LibraryView';
import { TabBar } from './features/shell/TabBar';
import { TopBar } from './features/shell/TopBar';
import { BudgetSheet } from './features/today/BudgetSheet';
import { CheckInSheet } from './features/today/CheckInSheet';
import { ReflectionSheet } from './features/today/ReflectionSheet';
import { TodayView } from './features/today/TodayView';
import { WeekPickerSheet } from './features/today/WeekPickerSheet';
import { BugTimerPopover } from './features/tools/BugTimerPopover';
import { IdeaPopover } from './features/tools/IdeaPopover';
import { useLearningStore } from './stores/useLearningStore';
import { Toast } from './ui/primitives';
import { useUiSession } from './ui/sessionState';

const LazySourceSplitReaderModal = lazy(() =>
  import('./features/reader/SourceSplitReaderModal').then((m) => ({
    default: m.SourceSplitReaderModal,
  })),
);

const LazyAddSourceSheet = lazy(() =>
  import('./features/library/AddSourceSheet').then((m) => ({
    default: m.AddSourceSheet,
  })),
);

const LazySyncPopover = lazy(() =>
  import('./features/tools/SyncPopover').then((m) => ({
    default: m.SyncPopover,
  })),
);

export function App() {
  const initialized = useLearningStore((s) => s.initialized);
  const activeView = useLearningStore((s) => s.activeView);
  const selectedSourceId = useLearningStore((s) => s.selectedSourceId);
  const hydrate = useLearningStore((s) => s.hydrate);
  const overlayKind = useUiSession((s) => s.overlay?.kind ?? null);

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
          {activeView === 'cockpit' && <TodayView />}
          {activeView === 'skill-tree' && <JourneyView />}
          {activeView === 'vault' && <LibraryView />}
        </>
      )}

      <TaskInspectorDrawer />
      <CheckInSheet />
      <WeekPickerSheet />
      <BudgetSheet />
      <ReflectionSheet />
      <IdeaPopover />
      <BugTimerPopover />

      {selectedSourceId !== null && (
        <Suspense fallback={null}>
          <LazySourceSplitReaderModal />
        </Suspense>
      )}

      {overlayKind === 'add-source' && (
        <Suspense fallback={null}>
          <LazyAddSourceSheet />
        </Suspense>
      )}

      {overlayKind === 'sync' && (
        <Suspense fallback={null}>
          <LazySyncPopover />
        </Suspense>
      )}

      <Toast />
    </>
  );
}

export default App;
