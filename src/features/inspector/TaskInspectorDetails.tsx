import {
  BookMarked,
  BookOpen,
  CheckCircle2,
  Flame,
  Laptop,
  ListChecks,
  Monitor,
  Terminal,
} from 'lucide-react';
import type { CuratedSource, SourceReadStatus, TaskSpec } from '../../schemas/learning.schema';

type AttachedSourceItem = {
  source: CuratedSource;
  readStatus: SourceReadStatus;
};

type TaskInspectorDetailsProps = {
  task: TaskSpec;
  attachedSources: AttachedSourceItem[];
  onOpenSource: (sourceId: string) => void;
};

function getReadStatusMeta(status: SourceReadStatus) {
  if (status === 'digested') {
    return { label: 'Đã nắm', bg: 'var(--status-mastered-soft)', fg: 'var(--status-mastered)' };
  }
  if (status === 'skimmed') {
    return { label: 'Đọc lướt', bg: 'var(--status-active-soft)', fg: 'var(--status-active)' };
  }
  return { label: 'Chưa đọc', bg: 'var(--bg-surface)', fg: 'var(--fg-muted)' };
}

export function TaskInspectorDetails({
  task,
  attachedSources,
  onOpenSource,
}: TaskInspectorDetailsProps) {
  return (
    <>
      <section className="space-y-3 border-b p-5" style={{ borderColor: 'var(--border-subtle)' }}>
        <h3 className="text-base font-semibold font-display-editorial" style={{ color: 'var(--fg-primary)' }}>
          Các Nguồn Đã Cào Gắn Với Task Này ({attachedSources.length})
        </h3>

        {attachedSources.length === 0 ? (
          <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>
            Chưa có nguồn tài liệu nào gắn trực tiếp với task này.
          </p>
        ) : (
          <div className="space-y-2.5">
            {attachedSources.map(({ source, readStatus }) => {
              const statusMeta = getReadStatusMeta(readStatus);
              const ReaderIcon = readStatus === 'digested' ? BookMarked : BookOpen;
              return (
                <div
                  key={source.id}
                  className="flex flex-col gap-2.5 rounded-xl p-3.5 sm:flex-row sm:items-center sm:justify-between"
                  style={{ backgroundColor: 'var(--bg-subtle)' }}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold font-mono-code" style={{ color: 'var(--fg-secondary)' }}>
                        {source.provider}
                      </span>
                      <span className="text-xs font-mono-code" style={{ color: 'var(--fg-muted)' }}>
                        {source.estimatedReadMinutes} phút đọc
                      </span>
                      <span
                        className="rounded-md px-2 py-0.5 text-xs font-medium"
                        style={{ backgroundColor: statusMeta.bg, color: statusMeta.fg }}
                      >
                        {statusMeta.label}
                      </span>
                    </div>
                    <p className="text-sm font-semibold leading-snug" style={{ color: 'var(--fg-primary)' }}>
                      {source.title}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenSource(source.id)}
                    className="interactive-lift inline-flex min-h-9 shrink-0 items-center justify-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold"
                    style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--fg-on-accent)' }}
                  >
                    <ReaderIcon size={16} strokeWidth={1.75} />
                    <span>Mở Split-Reader Đọc Ngay</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="space-y-4 p-5">
        <h3 className="text-base font-semibold font-display-editorial" style={{ color: 'var(--fg-primary)' }}>
          Chi tiết kỹ thuật của Task
        </h3>

        <p className="text-sm leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
          {task.learningObjective}
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5 rounded-xl p-3.5" style={{ backgroundColor: 'var(--bg-subtle)' }}>
            <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--status-info)' }}>
              <Laptop size={16} strokeWidth={1.75} />
              <span>Ca Đọc Laptop (Ban ngày)</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--fg-primary)' }}>
              {task.daytimeSlice}
            </p>
          </div>

          <div className="space-y-1.5 rounded-xl p-3.5" style={{ backgroundColor: 'var(--bg-subtle)' }}>
            <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
              <Monitor size={16} strokeWidth={1.75} />
              <span>Ca Code PC Nhà (21:15–23:00)</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--fg-primary)' }}>
              {task.eveningSlice}
            </p>
          </div>
        </div>

        {task.instructions.length > 0 && (
          <div className="space-y-2">
            <h4 className="flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--fg-primary)' }}>
              <ListChecks size={16} strokeWidth={1.75} />
              <span>Hướng dẫn từng bước</span>
            </h4>
            <ol className="list-decimal space-y-1.5 pl-5 text-sm" style={{ color: 'var(--fg-secondary)' }}>
              {task.instructions.map((step, idx) => (
                <li key={`${task.id}-inst-${idx}`} className="leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="space-y-1.5 rounded-xl p-3.5" style={{ backgroundColor: 'var(--bg-subtle)' }}>
          <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--fg-primary)' }}>
            <Terminal size={16} strokeWidth={1.75} />
            <span>Bài tập thực hành & Đầu ra kỳ vọng</span>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
            {task.practicalExercise}
          </p>
          <p className="pt-1 text-xs font-mono-code" style={{ color: 'var(--fg-muted)' }}>
            Đầu ra: {task.expectedOutput}
          </p>
        </div>

        <div className="space-y-1.5 rounded-xl p-3.5" style={{ backgroundColor: 'var(--accent-primary-soft)' }}>
          <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
            <Flame size={16} strokeWidth={1.75} />
            <span>Thử thách Twist 15 phút (Tắt AI để kiểm chứng L4)</span>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--fg-primary)' }}>
            {task.twistChallenge}
          </p>
        </div>

        {task.acceptanceCriteria.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold" style={{ color: 'var(--fg-primary)' }}>
              Tiêu chí nghiệm thu (Acceptance Criteria)
            </h4>
            <ul className="space-y-1.5">
              {task.acceptanceCriteria.map((ac, idx) => (
                <li
                  key={`${task.id}-ac-${idx}`}
                  className="flex items-start gap-2 text-sm leading-relaxed"
                  style={{ color: 'var(--fg-secondary)' }}
                >
                  <span className="mt-0.5 shrink-0" style={{ color: 'var(--status-mastered)' }}>
                    <CheckCircle2 size={16} strokeWidth={1.75} />
                  </span>
                  <span>{ac}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}
