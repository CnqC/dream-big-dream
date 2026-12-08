import { BookMarked, Home, Map as MapIcon, type LucideIcon } from 'lucide-react';
import { useLearningStore, type ActiveView } from '../../stores/useLearningStore';
import { NAV } from '../../ui/labels';

const TAB_ITEMS: ReadonlyArray<{
  view: ActiveView;
  label: string;
  Icon: LucideIcon;
}> = [
  { view: 'cockpit', label: NAV.today, Icon: Home },
  { view: 'skill-tree', label: NAV.journey, Icon: MapIcon },
  { view: 'vault', label: NAV.library, Icon: BookMarked },
];

export function TabBar() {
  const activeView = useLearningStore((s) => s.activeView);
  const setActiveView = useLearningStore((s) => s.setActiveView);

  return (
    <nav className="tabbar" aria-label="Điều hướng di động">
      {TAB_ITEMS.map(({ view, label, Icon }) => (
        <button
          key={view}
          type="button"
          aria-current={activeView === view ? 'page' : undefined}
          onClick={() => setActiveView(view)}
        >
          <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
