import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  pressed?: boolean;
  children: ReactNode;
}

export function Chip({
  pressed,
  className = '',
  type = 'button',
  children,
  ...rest
}: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={pressed}
      className={`chip ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
