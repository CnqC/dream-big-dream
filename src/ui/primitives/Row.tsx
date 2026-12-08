import type { ReactNode } from 'react';
import { StatusRing, type RingState } from './StatusRing';

export interface RowProps {
  ring: RingState;
  title: string;
  subtitle?: string;
  tag?: string | null;
  right?: ReactNode;
  onClick?: () => void;
  ariaLabel?: string;
}

export function Row({
  ring,
  title,
  subtitle,
  tag,
  right,
  onClick,
  ariaLabel,
}: RowProps) {
  const content = (
    <>
      <StatusRing state={ring} />
      <span className="rt">
        {title}
        {subtitle && <small>{subtitle}</small>}
      </span>
      {tag && <span className="tag">{tag}</span>}
      {right}
    </>
  );

  if (!onClick) {
    return <div className="row">{content}</div>;
  }

  return (
    <button type="button" className="row" onClick={onClick} aria-label={ariaLabel}>
      {content}
    </button>
  );
}
