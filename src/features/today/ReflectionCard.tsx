import { Flag } from 'lucide-react';
import { Button } from '../../ui/primitives';
import { useUiSession } from '../../ui/sessionState';

export function ReflectionCard() {
  const openOverlay = useUiSession((s) => s.openOverlay);

  return (
    <section className="card reflect-card" aria-label="Phản biện cuối tuần">
      <Flag size={20} strokeWidth={1.75} aria-hidden="true" style={{ flex: 'none' }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <b style={{ display: 'block', fontWeight: 600 }}>Phản biện cuối tuần</b>
        <span className="muted">3 câu · 10 phút · không nhìn tài liệu</span>
      </div>
      <Button
        variant="secondary"
        onClick={() => openOverlay({ kind: 'reflection' })}
      >
        Trả lời
      </Button>
    </section>
  );
}
