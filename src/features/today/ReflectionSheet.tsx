import { useRef, useState } from 'react';
import { WEEKS } from '../../data/curriculum-data';
import type { WeekSpec } from '../../schemas/learning.schema';
import { useLearningStore } from '../../stores/useLearningStore';
import { Button, Sheet, showToast } from '../../ui/primitives';
import { useUiSession } from '../../ui/sessionState';

interface ReflectionModalProps {
  week: WeekSpec;
  onClose: () => void;
}

function ReflectionModal({ week, onClose }: ReflectionModalProps) {
  const snapshot = useLearningStore((s) => s.snapshot);
  const saveWeekReflection = useLearningStore((s) => s.saveWeekReflection);

  const questions = week.reviewQuestions.slice(0, 3);
  const totalSteps = Math.max(1, questions.length);
  const existing = snapshot.weekReflections[String(week.weekNumber)]?.answers ?? [];

  const [step, setStep] = useState<number>(0);
  const [answers, setAnswers] = useState<string[]>(() => [
    existing[0] ?? '',
    existing[1] ?? '',
    existing[2] ?? '',
  ]);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const handleNext = () => {
    saveWeekReflection(week.weekNumber, answers);
    if (step < totalSteps - 1) {
      setStep(step + 1);
      window.setTimeout(() => textareaRef.current?.focus(), 0);
    } else {
      onClose();
      showToast('Xong phản biện tuần');
    }
  };

  return (
    <Sheet
      open
      onClose={onClose}
      variant="modal"
      title={`Phản biện tuần ${week.weekNumber} · ${step + 1}/${totalSteps}`}
      ariaLabel={`Phản biện tuần ${week.weekNumber}`}
      bodyClassName="gap3"
      footer={
        <Button variant="primary" block onClick={handleNext}>
          {step < totalSteps - 1 ? 'Câu tiếp' : 'Xong'}
        </Button>
      }
    >
      <p className="h-md" style={{ margin: 0 }}>
        {questions[step] ?? ''}
      </p>
      <textarea
        ref={textareaRef}
        data-autofocus="true"
        className="field"
        aria-label={`Câu trả lời ${step + 1}`}
        placeholder="Trả lời ngắn, không mở tài liệu"
        value={answers[step] ?? ''}
        onChange={(e) => {
          const val = e.target.value;
          setAnswers((prev) => {
            const next = [...prev];
            next[step] = val;
            return next;
          });
        }}
      />
    </Sheet>
  );
}

export function ReflectionSheet() {
  const overlay = useUiSession((s) => s.overlay);
  const closeOverlay = useUiSession((s) => s.closeOverlay);
  const currentWeek = useLearningStore((s) => s.snapshot.currentWeek);

  if (overlay?.kind !== 'reflection') return null;

  const week = WEEKS.find((w) => w.weekNumber === currentWeek) ?? WEEKS[0];
  if (!week) return null;

  return (
    <ReflectionModal key={week.weekNumber} week={week} onClose={closeOverlay} />
  );
}
