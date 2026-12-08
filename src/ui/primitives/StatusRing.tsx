import { Check } from 'lucide-react';
import type { SourceReadStatus } from '../../schemas/learning.schema';

export type RingState = 'empty' | 'doing' | 'ok';

export function masteryToRing(level: number): RingState {
  if (level >= 3) return 'ok';
  if (level > 0) return 'doing';
  return 'empty';
}

export function readToRing(status: SourceReadStatus | undefined): RingState {
  if (status === 'digested') return 'ok';
  if (status === 'skimmed') return 'doing';
  return 'empty';
}

export function StatusRing({ state }: { state: RingState }) {
  return (
    <span className={`ring ${state === 'empty' ? '' : state}`.trim()} aria-hidden="true">
      {state === 'ok' && <Check size={11} strokeWidth={3} />}
    </span>
  );
}
