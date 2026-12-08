import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

export interface AccordionProps {
  title: ReactNode;
  count?: number | string;
  defaultOpen?: boolean;
  className?: string;
  children: ReactNode;
}

export function Accordion({
  title,
  count,
  defaultOpen = false,
  className = '',
  children,
}: AccordionProps) {
  return (
    <details className={`acc ${className}`.trim()} open={defaultOpen}>
      <summary>
        <span>
          {title}
          {count !== undefined && count !== '' && (
            <span className="count"> · {count}</span>
          )}
        </span>
        <ChevronDown size={16} strokeWidth={1.75} className="acc-chev" aria-hidden="true" />
      </summary>
      <div className="acc-body">{children}</div>
    </details>
  );
}
