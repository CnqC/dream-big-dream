import { useState } from 'react';
import { TASKS } from '../../data/curriculum-data';
import type {
  ConfidenceTag,
  MasteryLevel,
  TaskSpec,
} from '../../schemas/learning.schema';
import { useLearningStore } from '../../stores/useLearningStore';
import { CONFIDENCE, CTA, MASTERY, shortTitle } from '../../ui/labels';
import {
  Accordion,
  Button,
  Chip,
  MasteryBar,
  Sheet,
  showToast,
} from '../../ui/primitives';
import { getShift, getWeekTasks, pickNextTask } from '../../ui/selectors';
import { useUiSession } from '../../ui/sessionState';

const LEVELS: ReadonlyArray<Exclude<MasteryLevel, 0>> = [1, 2, 3, 4];
const CONFIDENCE_OPTIONS: ReadonlyArray<Exclude<ConfidenceTag, 'unstarted'>> = [
  'solid',
  'needs_review',
  'stuck',
];

interface CheckInModalProps {
  task: TaskSpec;
  onClose: () => void;
}

function CheckInModal({ task, onClose }: CheckInModalProps) {
  const snapshot = useLearningStore((s) => s.snapshot);
  const updateTaskProgress = useLearningStore((s) => s.updateTaskProgress);
  const setResumeBreadcrumb = useLearningStore((s) => s.setResumeBreadcrumb);
  const shiftOverride = useUiSession((s) => s.shiftOverride);

  const cur = snapshot.taskProgress[task.id];
  const [pick, setPick] = useState<number>(cur?.masteryLevel ?? 0);
  const [confidence, setConfidence] = useState<ConfidenceTag>(
    cur?.confidence ?? 'unstarted',
  );
  const [crumb, setCrumb] = useState<string>(snapshot.resumeBreadcrumb);
  const [evidenceLinkOrLog, setEvidenceLinkOrLog] = useState<string>(
    cur?.evidenceLinkOrLog ?? '',
  );
  const [pitfallNote, setPitfallNote] = useState<string>(
    cur?.pitfallNote ?? '',
  );

  const handleSave = () => {
    if (pick < 1) {
      showToast('Chọn bậc trước đã');
      return;
    }
    const shift = shiftOverride ?? getShift();
    updateTaskProgress(task.id, {
      masteryLevel: pick,
      confidence,
      daytimeDone: shift === 'read' ? true : (cur?.daytimeDone ?? false),
      eveningDone: shift === 'code' ? true : (cur?.eveningDone ?? false),
      twistPassed: pick === 4 ? true : (cur?.twistPassed ?? false),
      evidenceLinkOrLog: evidenceLinkOrLog.trim(),
      pitfallNote: pitfallNote.trim(),
    });
    setResumeBreadcrumb(crumb.trim());
    onClose();
    showToast(pick >= 3 ? 'Đạt bài! Mai gặp lại' : 'Đã lưu · Mai gặp lại');
  };

  return (
    <Sheet
      open
      onClose={onClose}
      variant="modal"
      title={`Chốt buổi · ${shortTitle(task.id, task.title)}`}
      ariaLabel="Chốt buổi"
      bodyClassName="gap5"
      footer={
        <Button variant="primary" block onClick={handleSave}>
          {CTA.save}
        </Button>
      }
    >
      <div>
        <p className="q-label">
          <span>1</span>Mình đang ở bậc nào?
        </p>
        <div className="levels" role="radiogroup" aria-label="Mình đang ở bậc nào?">
          {LEVELS.map((lv) => (
            <button
              key={lv}
              type="button"
              className="level-card"
              role="radio"
              aria-checked={pick === lv}
              onClick={() => setPick(lv)}
            >
              <MasteryBar level={lv} />
              <span>
                <b>{MASTERY[lv].short}</b>
                <small>{MASTERY[lv].hint}</small>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="q-label">
          <span>2</span>Cảm giác?
        </p>
        <div className="chips" role="group" aria-label="Cảm giác">
          {CONFIDENCE_OPTIONS.map((key) => (
            <Chip
              key={key}
              pressed={confidence === key}
              onClick={() => setConfidence(key)}
            >
              {CONFIDENCE[key]}
            </Chip>
          ))}
        </div>
      </div>

      <div>
        <label
          className="q-label"
          htmlFor="checkin-crumb"
          style={{ display: 'block' }}
        >
          <span>3</span>Mai bắt đầu từ…
        </label>
        <input
          id="checkin-crumb"
          type="text"
          className="field"
          placeholder="1 câu, vd: viết tiếp test cho hàm X"
          value={crumb}
          onChange={(e) => setCrumb(e.target.value)}
        />
      </div>

      <Accordion title="Thêm bằng chứng" count="tùy chọn">
        <div className="gap3">
          <input
            type="text"
            className="field"
            aria-label="Link commit hoặc kết quả pytest"
            placeholder="Link commit / kết quả pytest"
            value={evidenceLinkOrLog}
            onChange={(e) => setEvidenceLinkOrLog(e.target.value)}
          />
          <input
            type="text"
            className="field"
            aria-label="Một lỗi sai vừa gặp"
            placeholder="1 lỗi sai vừa gặp"
            value={pitfallNote}
            onChange={(e) => setPitfallNote(e.target.value)}
          />
        </div>
      </Accordion>
    </Sheet>
  );
}

export function CheckInSheet() {
  const overlay = useUiSession((s) => s.overlay);
  const closeOverlay = useUiSession((s) => s.closeOverlay);
  const snapshot = useLearningStore((s) => s.snapshot);

  if (overlay?.kind !== 'checkin') return null;

  const task =
    (overlay.taskId ? TASKS.find((t) => t.id === overlay.taskId) : undefined) ??
    pickNextTask(snapshot) ??
    getWeekTasks(snapshot).visible[0] ??
    TASKS[0];

  if (!task) return null;

  return <CheckInModal key={task.id} task={task} onClose={closeOverlay} />;
}
