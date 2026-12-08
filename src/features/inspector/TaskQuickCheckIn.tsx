import { AlertTriangle, Check, CheckCircle2, RotateCcw } from 'lucide-react';
import type {
  ConfidenceTag,
  MasteryLevel,
  TaskProgressRecord,
} from '../../schemas/learning.schema';

const MASTERY_OPTIONS: ReadonlyArray<{ level: MasteryLevel; label: string }> = [
  { level: 0, label: 'L0 Chưa học' },
  { level: 1, label: 'L1 Đọc hiểu' },
  { level: 2, label: 'L2 Cần gợi ý' },
  { level: 3, label: 'L3 Tự gõ tay 100%' },
  { level: 4, label: 'L4 Vượt Twist' },
];

const CONFIDENCE_OPTIONS: ReadonlyArray<{
  tag: Exclude<ConfidenceTag, 'unstarted'>;
  label: string;
  activeBg: string;
  activeFg: string;
  Icon: typeof CheckCircle2;
}> = [
  {
    tag: 'solid',
    label: 'Chắc tay',
    activeBg: 'var(--status-mastered-soft)',
    activeFg: 'var(--status-mastered)',
    Icon: CheckCircle2,
  },
  {
    tag: 'needs_review',
    label: 'Hơi lấn cấn cần ôn',
    activeBg: 'var(--status-active-soft)',
    activeFg: 'var(--status-active)',
    Icon: RotateCcw,
  },
  {
    tag: 'stuck',
    label: 'Đang kẹt bug',
    activeBg: 'var(--status-blocked-soft)',
    activeFg: 'var(--status-blocked)',
    Icon: AlertTriangle,
  },
];

type TaskQuickCheckInProps = {
  taskId: string;
  progress: TaskProgressRecord;
  onUpdate: (taskId: string, patch: Partial<TaskProgressRecord>) => void;
};

export function TaskQuickCheckIn({ taskId, progress, onUpdate }: TaskQuickCheckInProps) {
  return (
    <section
      className="space-y-4 border-b p-5"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <h3 className="text-base font-semibold font-display-editorial">
        Đánh dấu tôi học thế nào (30 giây)
      </h3>

      <div className="space-y-1.5">
        <p className="text-xs font-medium" style={{ color: 'var(--fg-secondary)' }}>
          Mức độ làm chủ thực tế
        </p>
        <div className="flex flex-wrap gap-1.5">
          {MASTERY_OPTIONS.map((opt) => {
            const active = progress.masteryLevel === opt.level;
            const high = opt.level >= 3;
            return (
              <button
                key={opt.level}
                type="button"
                onClick={() =>
                  onUpdate(taskId, {
                    masteryLevel: opt.level,
                    confidence:
                      opt.level === 0
                        ? 'unstarted'
                        : progress.confidence === 'unstarted'
                          ? high
                            ? 'solid'
                            : 'needs_review'
                          : progress.confidence,
                  })
                }
                className="interactive-lift min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor: active
                    ? high
                      ? 'var(--status-mastered)'
                      : 'var(--accent-primary)'
                    : 'var(--bg-subtle)',
                  color: active ? 'var(--fg-on-accent)' : 'var(--fg-secondary)',
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5">
        <p className="text-xs font-medium" style={{ color: 'var(--fg-secondary)' }}>
          Cảm giác thực chiến
        </p>
        <div className="flex flex-wrap gap-1.5">
          {CONFIDENCE_OPTIONS.map(({ tag, label, activeBg, activeFg, Icon }) => {
            const active = progress.confidence === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => onUpdate(taskId, { confidence: tag })}
                className="interactive-lift inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor: active ? activeBg : 'var(--bg-subtle)',
                  color: active ? activeFg : 'var(--fg-secondary)',
                }}
              >
                <Icon size={16} strokeWidth={1.75} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        {[
          { key: 'daytimeDone' as const, label: 'Đã xong Ca Đọc Ban Ngày', checked: progress.daytimeDone },
          { key: 'eveningDone' as const, label: 'Đã xong Ca Code Tối', checked: progress.eveningDone },
          { key: 'twistPassed' as const, label: 'Đã vượt bài Twist 15p', checked: progress.twistPassed },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => onUpdate(taskId, { [item.key]: !item.checked })}
            className="interactive-lift flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold"
            style={{
              backgroundColor: item.checked ? 'var(--status-mastered-soft)' : 'var(--bg-subtle)',
              color: item.checked ? 'var(--status-mastered)' : 'var(--fg-secondary)',
            }}
          >
            <Check size={16} strokeWidth={1.75} />
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <div className="space-y-3 pt-1">
        <label className="block space-y-1">
          <span className="text-xs font-medium" style={{ color: 'var(--fg-secondary)' }}>
            Bằng chứng (pytest log / link Git commit)
          </span>
          <input
            type="text"
            value={progress.evidenceLinkOrLog}
            onChange={(e) => onUpdate(taskId, { evidenceLinkOrLog: e.target.value })}
            placeholder="Ví dụ: 12 passed in 0.42s hoặc commit a1b2c3d..."
            className="min-h-10 w-full rounded-lg border px-3 py-2 text-xs font-mono-code"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--fg-primary)',
            }}
          />
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-medium" style={{ color: 'var(--fg-secondary)' }}>
            1 dòng Lỗi đã vấp / Bài học xương máu
          </span>
          <input
            type="text"
            value={progress.pitfallNote}
            onChange={(e) => onUpdate(taskId, { pitfallNote: e.target.value })}
            placeholder="Ghi ngắn lỗi thực tế đã gỡ được để ôn lại trước phỏng vấn..."
            className="min-h-10 w-full rounded-lg border px-3 py-2 text-sm"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--fg-primary)',
            }}
          />
        </label>
      </div>
    </section>
  );
}
