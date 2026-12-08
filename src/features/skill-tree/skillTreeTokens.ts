import {
  AlertTriangle,
  CheckCircle2,
  Circle,
  RotateCcw,
} from 'lucide-react';
import type {
  ConfidenceTag,
  CuratedSource,
  SourceReadStatus,
  TaskPriority,
} from '../../schemas/learning.schema';

export type TaskNodeSourceChip = Pick<CuratedSource, 'id' | 'title' | 'provider'> & {
  readStatus: SourceReadStatus;
};

export const MASTERY_LABELS: Record<number, string> = {
  0: 'Chưa học',
  1: 'L1 Đọc hiểu',
  2: 'L2 Cần gợi ý',
  3: 'L3 Tự gõ tay',
  4: 'L4 Vượt Twist',
};

export function getPriorityColors(priority: TaskPriority): { bg: string; fg: string } {
  if (priority === 'P0') {
    return { bg: 'var(--accent-primary-soft)', fg: 'var(--accent-primary)' };
  }
  if (priority === 'P1') {
    return { bg: 'var(--status-info-soft)', fg: 'var(--status-info)' };
  }
  return { bg: 'var(--bg-subtle)', fg: 'var(--fg-secondary)' };
}

export function getConfidenceMeta(confidence: ConfidenceTag) {
  if (confidence === 'solid') {
    return {
      label: 'Chắc tay',
      bg: 'var(--status-mastered-soft)',
      fg: 'var(--status-mastered)',
      Icon: CheckCircle2,
    };
  }
  if (confidence === 'needs_review') {
    return {
      label: 'Cần ôn',
      bg: 'var(--status-active-soft)',
      fg: 'var(--status-active)',
      Icon: RotateCcw,
    };
  }
  if (confidence === 'stuck') {
    return {
      label: 'Đang kẹt',
      bg: 'var(--status-blocked-soft)',
      fg: 'var(--status-blocked)',
      Icon: AlertTriangle,
    };
  }
  return {
    label: 'Chưa thử',
    bg: 'var(--bg-subtle)',
    fg: 'var(--fg-muted)',
    Icon: Circle,
  };
}

export function getSourceChipColors(status: SourceReadStatus): { bg: string; fg: string } {
  if (status === 'digested') {
    return { bg: 'var(--status-mastered-soft)', fg: 'var(--status-mastered)' };
  }
  if (status === 'skimmed') {
    return { bg: 'var(--status-active-soft)', fg: 'var(--status-active)' };
  }
  return { bg: 'var(--bg-subtle)', fg: 'var(--fg-secondary)' };
}
