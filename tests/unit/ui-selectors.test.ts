/** Đích: tests/unit/ui-selectors.test.ts */
import { describe, expect, it } from 'vitest';
import { createDefaultSnapshot } from '../../src/db/learning-db';
import {
  getShift,
  getWeekProgress,
  getWeekTasks,
  pickNextTask,
  shouldShowReflection,
} from '../../src/ui/selectors';

const progress = (taskId: string, masteryLevel: number) => ({
  taskId,
  masteryLevel,
  confidence: 'solid' as const,
  daytimeDone: true,
  eveningDone: true,
  twistPassed: masteryLevel === 4,
  evidenceLinkOrLog: '',
  pitfallNote: '',
  updatedAt: '2026-12-08T00:00:00.000Z',
});

describe('ui selectors', () => {
  it('ca Code từ 18:00, ca Đọc ban ngày', () => {
    expect(getShift(new Date('2026-12-08T21:15:00'))).toBe('code');
    expect(getShift(new Date('2026-12-08T09:00:00'))).toBe('read');
  });

  it('việc tiếp theo là bài đầu tiên chưa đạt bậc 3', () => {
    const s = { ...createDefaultSnapshot(), currentWeek: 1 };
    expect(pickNextTask(s)?.id).toBe('B1-T01');
    s.taskProgress = { 'B1-T01': progress('B1-T01', 3) };
    expect(pickNextTask(s)?.id).toBe('B1-T02');
    s.taskProgress['B1-T02'] = progress('B1-T02', 4);
    expect(pickNextTask(s)).toBeNull();
    expect(getWeekProgress(s)).toEqual({ passed: 2, total: 2 });
  });

  it('tuần bận ẩn bài không bắt buộc', () => {
    const s = { ...createDefaultSnapshot(), currentWeek: 4, weeklyBudgetMode: 'busy_8_10' as const };
    const { visible, hidden } = getWeekTasks(s);
    expect(visible.every((t) => t.priority === 'P0')).toBe(true);
    expect(hidden.map((t) => t.id)).toContain('B1-T07');
  });

  it('phản biện tuần hiện cuối tuần khi chưa trả lời', () => {
    const s = { ...createDefaultSnapshot(), currentWeek: 1 };
    expect(shouldShowReflection(s, new Date('2026-12-12T10:00:00'))).toBe(true); // Thứ 7
    expect(shouldShowReflection(s, new Date('2026-12-09T10:00:00'))).toBe(false); // Thứ 4
  });
});
