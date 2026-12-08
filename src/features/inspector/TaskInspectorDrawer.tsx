import { useMemo } from 'react';
import { TASKS } from '../../data/curriculum-data';
import type { CuratedSource } from '../../schemas/learning.schema';
import { getAllSources, useLearningStore } from '../../stores/useLearningStore';
import { shortSourceTitle, shortTitle } from '../../ui/labels';
import {
  Accordion,
  Button,
  MasteryBar,
  readToRing,
  Row,
  Sheet,
} from '../../ui/primitives';
import { getShift, mastery } from '../../ui/selectors';
import { useUiSession } from '../../ui/sessionState';

export function TaskInspectorDrawer() {
  const selectedTaskId = useLearningStore((s) => s.selectedTaskId);
  const snapshot = useLearningStore((s) => s.snapshot);
  const openTaskInspector = useLearningStore((s) => s.openTaskInspector);
  const openSourceReader = useLearningStore((s) => s.openSourceReader);

  const shiftOverride = useUiSession((s) => s.shiftOverride);
  const openOverlay = useUiSession((s) => s.openOverlay);
  const shift = shiftOverride ?? getShift();

  const task = useMemo(
    () => (selectedTaskId ? TASKS.find((t) => t.id === selectedTaskId) ?? null : null),
    [selectedTaskId],
  );

  const srcs = useMemo<CuratedSource[]>(() => {
    if (!task) return [];
    const allSources = getAllSources(snapshot);
    const byId = new Map(allSources.map((src) => [src.id, src]));
    const seen = new Set<string>();
    const list: CuratedSource[] = [];

    for (const sid of task.sourceIds) {
      const found = byId.get(sid);
      if (found && !seen.has(found.id)) {
        seen.add(found.id);
        list.push(found);
      }
    }
    for (const src of allSources) {
      if (src.isCustom && src.taskIds.includes(task.id) && !seen.has(src.id)) {
        seen.add(src.id);
        list.push(src);
      }
    }
    return list;
  }, [snapshot, task]);

  const lv = task ? mastery(snapshot, task.id) : 0;

  return (
    <Sheet
      open={Boolean(task)}
      onClose={() => openTaskInspector(null)}
      variant="drawer"
      ariaLabel="Chi tiết bài"
      title={
        <span
          className="mono muted"
          style={{ fontSize: 'var(--t-xs)', fontWeight: 400 }}
        >
          {task?.id}
        </span>
      }
      footer={
        <Button
          variant="primary"
          block
          onClick={() => {
            if (!task) return;
            openOverlay({ kind: 'checkin', taskId: task.id });
          }}
        >
          Chốt kết quả
        </Button>
      }
    >
      {task && (
        <>
          <h2 className="h-lg">{shortTitle(task.id, task.title)}</h2>
          <p
            className="muted"
            style={{ fontSize: 'var(--t-xs)', margin: 'var(--s-1) 0 0' }}
          >
            {task.title}
          </p>
          <div style={{ marginTop: 'var(--s-3)' }}>
            <MasteryBar level={lv} showLabel />
          </div>

          <div
            key={`${task.id}-${shift}`}
            style={{ marginTop: 'var(--s-5)' }}
          >
            <Accordion title="Mục tiêu" defaultOpen={shift === 'read'}>
              {task.learningObjective}
            </Accordion>

            <Accordion
              title="Các bước"
              count={task.instructions.length}
              defaultOpen={shift === 'code'}
            >
              <ol style={{ listStyleType: 'decimal' }}>
                {task.instructions.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </Accordion>

            <Accordion title="Bài tập">{task.practicalExercise}</Accordion>

            <Accordion title="Twist 15′">{task.twistChallenge}</Accordion>

            <Accordion title="Đạt khi" count={task.acceptanceCriteria.length}>
              <ul style={{ listStyleType: 'disc' }}>
                {task.acceptanceCriteria.map((criterion, idx) => (
                  <li key={idx}>{criterion}</li>
                ))}
              </ul>
            </Accordion>

            <Accordion title="Tài liệu" count={srcs.length}>
              <div className="rows">
                {srcs.map((s) => {
                  const status = snapshot.sourceProgress[s.id]?.status ?? 'unread';
                  return (
                    <Row
                      key={s.id}
                      ring={readToRing(status)}
                      title={shortSourceTitle(s.title)}
                      right={
                        <span
                          className="mono muted"
                          style={{ fontSize: 'var(--t-xs)' }}
                        >
                          {s.estimatedReadMinutes}′
                        </span>
                      }
                      onClick={() => openSourceReader(s.id)}
                    />
                  );
                })}
              </div>
            </Accordion>
          </div>
        </>
      )}
    </Sheet>
  );
}

export default TaskInspectorDrawer;
