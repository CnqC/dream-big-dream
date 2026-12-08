export interface ProgressBarProps {
  value: number;
  max: number;
  ariaLabel?: string;
}

export function ProgressBar({ value, max, ariaLabel }: ProgressBarProps) {
  const pct = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  return (
    <div className="pbar" role="progressbar" aria-label={ariaLabel} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
      <i style={{ width: `${pct}%` }} />
    </div>
  );
}
