import { useLearningStore, type ActiveView } from '../../stores/useLearningStore';
import { NAV } from '../../ui/labels';
import { ToolButtons } from './ToolButtons';

const NAV_ITEMS: ReadonlyArray<{ view: ActiveView; label: string }> = [
  { view: 'cockpit', label: NAV.today },
  { view: 'skill-tree', label: NAV.journey },
  { view: 'vault', label: NAV.library },
];

export function TopBar() {
  const activeView = useLearningStore((s) => s.activeView);
  const setActiveView = useLearningStore((s) => s.setActiveView);

  return (
    <header className="topbar">
      <button
        type="button"
        className="brand"
        onClick={() => setActiveView('cockpit')}
        aria-label="DreamBig — Về màn Hôm nay"
      >
        <i className="brand-mark" aria-hidden="true">
          D
        </i>
        <span>DreamBig</span>
      </button>

      <nav className="navtabs" aria-label="Điều hướng chính">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.view}
            type="button"
            className="navtab"
            aria-current={activeView === item.view ? 'page' : undefined}
            onClick={() => setActiveView(item.view)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <ToolButtons />
    </header>
  );
}
