import type { MasteryLevel } from '../../schemas/learning.schema';
import { MASTERY } from '../labels';

export interface MasteryBarProps {
  level: number;
  mini?: boolean;
  showLabel?: boolean;
}

export function MasteryBar({ level, mini = false, showLabel = false }: MasteryBarProps) {
  const clamped = Math.min(4, Math.max(0, Math.round(level))) as MasteryLevel;
  const tone = clamped >= 3 ? 'ok' : 'doing';

  const bar = (
    <span
      className={`mbar ${tone} ${mini ? 'mini' : ''}`.trim()}
      aria-label={MASTERY[clamped].short}
    >
      {[1, 2, 3, 4].map((step) => (
        <i key={step} className={step <= clamped ? 'on' : ''} />
      ))}
    </span>
  );

  if (!showLabel) return bar;

  return (
    <div className="mastery">
      {bar}
      <span className="mlabel">{MASTERY[clamped].short}</span>
    </div>
  );
}
