import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  'aria-label': string;
  dot?: 'ok' | 'warn' | 'err' | null;
  children: ReactNode;
}

export function IconButton({
  dot = null,
  className = '',
  type = 'button',
  children,
  ...rest
}: IconButtonProps) {
  return (
    <button type={type} className={`iconbtn ${className}`.trim()} {...rest}>
      {children}
      {dot && (
        <span
          className={`iconbtn-dot ${dot === 'ok' ? '' : dot}`.trim()}
          aria-hidden="true"
        />
      )}
    </button>
  );
}
